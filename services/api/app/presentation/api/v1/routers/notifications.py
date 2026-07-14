"""Notification APIs."""

from fastapi import APIRouter, Depends

from app.application.schemas import ApiEnvelope, NotificationCreate, UserRead
from app.application.services import NotificationService
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, get_notification_service, require_permissions

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.post("/send", response_model=ApiEnvelope[dict[str, str]], status_code=202)
async def send_notification(
    payload: NotificationCreate,
    service: NotificationService = Depends(get_notification_service),
    _user: UserRead = Depends(require_permissions(Permission.WRITE)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, str]]:
    return ApiEnvelope(data=await service.queue(payload, correlation_id=correlation_id), correlation_id=correlation_id)
