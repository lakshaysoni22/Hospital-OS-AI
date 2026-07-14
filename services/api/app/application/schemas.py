"""Pydantic v2 schemas used by REST, WebSocket payloads, and services."""

from datetime import datetime
from decimal import Decimal
from typing import Any, Generic, TypeVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, SecretStr

from app.domain.enums import AiCapability, FileCategory, NotificationChannel, Permission, UserRole

T = TypeVar("T")


class ApiEnvelope(BaseModel, Generic[T]):
    data: T
    correlation_id: str | None = None


class ErrorEnvelope(BaseModel):
    error_code: str
    message: str
    details: dict[str, Any] = Field(default_factory=dict)
    correlation_id: str | None = None


class PageMeta(BaseModel):
    total: int
    limit: int
    offset: int


class Page(BaseModel, Generic[T]):
    items: list[T]
    meta: PageMeta


class PaginationParams(BaseModel):
    limit: int = Field(default=50, ge=1, le=250)
    offset: int = Field(default=0, ge=0)
    sort: str = "created_at"
    order: str = Field(default="desc", pattern="^(asc|desc)$")
    q: str | None = None


class ResourceCreate(BaseModel):
    name: str = Field(min_length=1, max_length=255)
    code: str | None = Field(default=None, max_length=80)
    status: str = "active"
    attributes: dict[str, Any] = Field(default_factory=dict)


class ResourceUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=255)
    code: str | None = Field(default=None, max_length=80)
    status: str | None = None
    attributes: dict[str, Any] | None = None


class ResourceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    code: str | None
    status: str
    attributes: dict[str, Any]
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None


class UserCreate(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=255)
    password: SecretStr = Field(min_length=12)
    role: UserRole
    hospital_id: UUID | None = None
    permissions: set[Permission] = Field(default_factory=set)


class UserRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    email: EmailStr
    full_name: str
    role: UserRole
    permissions: set[str]
    is_active: bool
    hospital_id: UUID | None
    created_at: datetime


class LoginRequest(BaseModel):
    email: EmailStr
    password: SecretStr


class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class RefreshTokenRequest(BaseModel):
    refresh_token: str


class ApiKeyCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    expires_at: datetime | None = None
    permissions: set[Permission] = Field(default_factory=set)


class ApiKeyRead(BaseModel):
    id: UUID
    name: str
    prefix: str
    expires_at: datetime | None
    created_at: datetime


class TwinBuildingCreate(ResourceCreate):
    hospital_id: UUID


class TwinFloorCreate(ResourceCreate):
    building_id: UUID
    level: int


class TwinRoomCreate(ResourceCreate):
    floor_id: UUID
    room_type: str
    capacity: int = Field(ge=0)


class TwinBedCreate(ResourceCreate):
    room_id: UUID
    patient_id: UUID | None = None


class TwinDeviceCreate(ResourceCreate):
    room_id: UUID | None = None
    device_type: str
    manufacturer: str | None = None


class TwinSensorCreate(ResourceCreate):
    device_id: UUID
    metric: str
    unit: str


class LiveUpdate(BaseModel):
    event_type: str
    aggregate_id: UUID
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime


class AiRequest(BaseModel):
    capability: AiCapability
    prompt: str = Field(min_length=1)
    context: dict[str, Any] = Field(default_factory=dict)
    patient_id: UUID | None = None
    hospital_id: UUID | None = None


class AiResponse(BaseModel):
    provider: str
    capability: AiCapability
    content: str
    confidence: Decimal | None = None
    citations: list[str] = Field(default_factory=list)
    metadata: dict[str, Any] = Field(default_factory=dict)


class FileUploadComplete(BaseModel):
    file_id: UUID
    object_key: str
    checksum_sha256: str
    category: FileCategory
    content_type: str
    size_bytes: int


class NotificationCreate(BaseModel):
    recipient_id: UUID | None = None
    channel: NotificationChannel
    subject: str
    body: str
    payload: dict[str, Any] = Field(default_factory=dict)


class ReportRequest(BaseModel):
    report_type: str
    hospital_id: UUID | None = None
    department_id: UUID | None = None
    start_at: datetime | None = None
    end_at: datetime | None = None
    filters: dict[str, Any] = Field(default_factory=dict)


class SearchResult(BaseModel):
    resource: str
    id: UUID
    title: str
    subtitle: str | None = None
    score: float = 1.0
    attributes: dict[str, Any] = Field(default_factory=dict)
