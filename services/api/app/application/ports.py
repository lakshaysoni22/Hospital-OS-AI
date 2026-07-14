"""Application ports implemented by infrastructure adapters."""

from collections.abc import AsyncIterator, Mapping, Sequence
from typing import Any, Protocol
from uuid import UUID

from app.application.schemas import AiRequest, AiResponse
from app.domain.events import DomainEvent


class Repository(Protocol):
    async def list(
        self,
        *,
        limit: int,
        offset: int,
        sort: str,
        order: str,
        q: str | None = None,
        filters: Mapping[str, Any] | None = None,
    ) -> tuple[Sequence[Any], int]: ...

    async def get(self, entity_id: UUID) -> Any: ...

    async def create(self, values: Mapping[str, Any]) -> Any: ...

    async def update(self, entity_id: UUID, values: Mapping[str, Any]) -> Any: ...

    async def soft_delete(self, entity_id: UUID) -> None: ...


class UnitOfWork(Protocol):
    async def __aenter__(self) -> "UnitOfWork": ...

    async def __aexit__(self, exc_type: object, exc: object, traceback: object) -> None: ...

    def repository(self, resource: str) -> Repository: ...

    async def commit(self) -> None: ...

    async def rollback(self) -> None: ...


class EventBus(Protocol):
    async def publish(self, event: DomainEvent) -> None: ...

    async def subscribe(self, topic: str) -> AsyncIterator[DomainEvent]: ...


class AiProvider(Protocol):
    name: str

    async def complete(self, request: AiRequest) -> AiResponse: ...


class StorageBackend(Protocol):
    async def save(self, *, object_key: str, content: bytes, content_type: str) -> str: ...

    async def signed_url(self, *, object_key: str, expires_seconds: int = 900) -> str: ...


class NotificationBackend(Protocol):
    async def send(self, *, channel: str, recipient: str | None, subject: str, body: str) -> None: ...


class IdentityRepository(Protocol):
    async def get_user_by_email(self, email: str) -> Any | None: ...

    async def get_user(self, user_id: UUID) -> Any | None: ...

    async def create_user(self, values: Mapping[str, Any]) -> Any: ...

    async def save_refresh_token(self, values: Mapping[str, Any]) -> Any: ...

    async def revoke_refresh_token(self, token_hash: str) -> None: ...

    async def create_api_key(self, values: Mapping[str, Any]) -> Any: ...
