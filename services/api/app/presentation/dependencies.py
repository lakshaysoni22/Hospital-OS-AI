"""FastAPI dependency injection."""

from collections.abc import AsyncIterator, Callable
from uuid import UUID

from fastapi import Depends, HTTPException, Request, Security, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.application.auth_service import AuthService
from app.application.schemas import UserRead
from app.application.services import (
    AiApplicationService,
    DigitalTwinService,
    NotificationService,
    ReportService,
    ResourceService,
    SearchService,
)
from app.domain.enums import Permission
from app.domain.exceptions import AuthorizationError
from app.infrastructure.ai.providers import ai_provider_registry
from app.infrastructure.config import Settings, get_settings
from app.infrastructure.database import get_session
from app.infrastructure.events import event_bus
from app.infrastructure.identity import SqlAlchemyIdentityRepository
from app.infrastructure.security import decode_token
from app.infrastructure.uow import SqlAlchemyUnitOfWork

bearer_scheme = HTTPBearer(auto_error=False)


def get_correlation_id(request: Request) -> str | None:
    return getattr(request.state, "correlation_id", None)


def get_resource_service() -> ResourceService:
    return ResourceService(SqlAlchemyUnitOfWork(), event_bus)


def get_search_service() -> SearchService:
    return SearchService(SqlAlchemyUnitOfWork())


def get_digital_twin_service(
    service: ResourceService = Depends(get_resource_service),
) -> DigitalTwinService:
    return DigitalTwinService(service)


def get_report_service() -> ReportService:
    return ReportService()


def get_notification_service() -> NotificationService:
    return NotificationService(event_bus)


def get_ai_service(settings: Settings = Depends(get_settings)) -> AiApplicationService:
    provider = ai_provider_registry.get(settings.ai_default_provider)
    return AiApplicationService(provider, event_bus)


async def get_auth_service(
    session: AsyncSession = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> AsyncIterator[AuthService]:
    yield AuthService(SqlAlchemyIdentityRepository(session), event_bus, settings)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Security(bearer_scheme),
    session: AsyncSession = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> UserRead:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing bearer token")
    payload = decode_token(credentials.credentials, settings)
    user_id = UUID(str(payload["sub"]))
    identity = SqlAlchemyIdentityRepository(session)
    user = await identity.get_user(user_id)
    if user is None or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User is inactive")
    return UserRead.model_validate(user)


def require_permissions(*permissions: Permission) -> Callable[[UserRead], UserRead]:
    def dependency(current_user: UserRead = Depends(get_current_user)) -> UserRead:
        if current_user.role in {"super_admin", "hospital_admin"}:
            return current_user
        granted = set(current_user.permissions)
        required = {permission.value for permission in permissions}
        if required and not required.issubset(granted):
            raise AuthorizationError("Insufficient permissions", details={"required": sorted(required)})
        return current_user

    return dependency
