"""Secure upload and file APIs."""

from hashlib import sha256
from uuid import uuid4

from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession

from app.application.schemas import ApiEnvelope, FileCategory, FileUploadComplete, UserRead
from app.domain.enums import Permission
from app.infrastructure.database import get_session
from app.infrastructure.models import MedicalFile
from app.infrastructure.storage.local import LocalStorageBackend
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/files", tags=["Files"])


@router.post("/upload", response_model=ApiEnvelope[FileUploadComplete], status_code=201)
async def upload_file(
    category: FileCategory,
    upload: UploadFile = File(...),
    session: AsyncSession = Depends(get_session),
    _user: UserRead = Depends(require_permissions(Permission.WRITE)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[FileUploadComplete]:
    content = await upload.read()
    checksum = sha256(content).hexdigest()
    object_key = f"{category.value}/{uuid4()}-{upload.filename}"
    storage = LocalStorageBackend()
    await storage.save(
        object_key=object_key,
        content=content,
        content_type=upload.content_type or "application/octet-stream",
    )
    row = MedicalFile(
        name=upload.filename or object_key,
        code=checksum[:12],
        status="active",
        attributes={},
        category=category.value,
        object_key=object_key,
        checksum_sha256=checksum,
        content_type=upload.content_type or "application/octet-stream",
        size_bytes=len(content),
    )
    session.add(row)
    await session.commit()
    await session.refresh(row)
    return ApiEnvelope(
        data=FileUploadComplete(
            file_id=row.id,
            object_key=row.object_key,
            checksum_sha256=row.checksum_sha256,
            category=category,
            content_type=row.content_type,
            size_bytes=row.size_bytes,
        ),
        correlation_id=correlation_id,
    )
