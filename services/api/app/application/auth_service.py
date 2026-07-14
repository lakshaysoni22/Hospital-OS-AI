"""Authentication and identity application services."""

from datetime import UTC, datetime, timedelta
from uuid import UUID

from app.application.ports import EventBus, IdentityRepository
from app.application.schemas import ApiKeyCreate, ApiKeyRead, TokenPair, UserCreate, UserRead
from app.domain.events import DomainEvent, DomainEvents
from app.domain.exceptions import AuthenticationError, ConflictError, NotFoundError
from app.infrastructure.config import Settings
from app.infrastructure.security import (
    create_api_key,
    create_token,
    hash_password,
    hash_token,
    verify_password,
)


class AuthService:
    def __init__(
        self,
        identity: IdentityRepository,
        event_bus: EventBus,
        settings: Settings,
    ) -> None:
        self._identity = identity
        self._event_bus = event_bus
        self._settings = settings

    async def register(self, payload: UserCreate, *, correlation_id: str | None) -> UserRead:
        existing = await self._identity.get_user_by_email(payload.email)
        if existing is not None:
            raise ConflictError("A user with this email already exists")

        user = await self._identity.create_user(
            {
                "email": payload.email,
                "full_name": payload.full_name,
                "hashed_password": hash_password(payload.password.get_secret_value()),
                "role": payload.role.value,
                "permissions": [permission.value for permission in payload.permissions],
                "hospital_id": payload.hospital_id,
            }
        )
        await self._event_bus.publish(
            DomainEvent(
                event_type=DomainEvents.USER_CREATED,
                aggregate_id=user.id,
                actor_id=user.id,
                correlation_id=correlation_id,
            )
        )
        return UserRead.model_validate(user)

    async def login(
        self,
        *,
        email: str,
        password: str,
        user_agent: str | None,
        ip_address: str | None,
        correlation_id: str | None,
    ) -> TokenPair:
        user = await self._identity.get_user_by_email(email)
        if user is None or not user.is_active or not verify_password(password, user.hashed_password):
            await self._event_bus.publish(
                DomainEvent(
                    event_type=DomainEvents.AUTH_LOGIN_FAILED,
                    aggregate_id=UUID(int=0),
                    payload={"email": email},
                    correlation_id=correlation_id,
                )
            )
            raise AuthenticationError("Invalid credentials")

        access_delta = timedelta(minutes=self._settings.access_token_minutes)
        refresh_delta = timedelta(days=self._settings.refresh_token_days)
        access_token = create_token(
            subject=user.id,
            settings=self._settings,
            expires_delta=access_delta,
            token_type="access",
            claims={"role": user.role, "permissions": user.permissions},
        )
        refresh_token = create_token(
            subject=user.id,
            settings=self._settings,
            expires_delta=refresh_delta,
            token_type="refresh",
        )
        await self._identity.save_refresh_token(
            {
                "user_id": user.id,
                "token_hash": hash_token(refresh_token),
                "expires_at": datetime.now(UTC) + refresh_delta,
                "user_agent": user_agent,
                "ip_address": ip_address,
            }
        )
        await self._event_bus.publish(
            DomainEvent(
                event_type=DomainEvents.AUTH_LOGIN_SUCCEEDED,
                aggregate_id=user.id,
                actor_id=user.id,
                correlation_id=correlation_id,
            )
        )
        return TokenPair(
            access_token=access_token,
            refresh_token=refresh_token,
            expires_in=int(access_delta.total_seconds()),
        )

    async def get_user(self, user_id: UUID) -> UserRead:
        user = await self._identity.get_user(user_id)
        if user is None:
            raise NotFoundError("User not found")
        return UserRead.model_validate(user)

    async def create_api_key(self, user_id: UUID, payload: ApiKeyCreate) -> tuple[str, ApiKeyRead]:
        raw_key, prefix, hashed = create_api_key()
        row = await self._identity.create_api_key(
            {
                "user_id": user_id,
                "name": payload.name,
                "prefix": prefix,
                "key_hash": hashed,
                "permissions": [permission.value for permission in payload.permissions],
                "expires_at": payload.expires_at,
            }
        )
        return raw_key, ApiKeyRead(
            id=row.id,
            name=row.name,
            prefix=row.prefix,
            expires_at=row.expires_at,
            created_at=row.created_at,
        )
