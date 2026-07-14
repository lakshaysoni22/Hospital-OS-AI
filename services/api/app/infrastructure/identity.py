"""Identity repository implementation."""

from collections.abc import Mapping
from typing import Any
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.infrastructure.models import ApiKey, RefreshToken, User


class SqlAlchemyIdentityRepository:
    def __init__(self, session: AsyncSession) -> None:
        self._session = session

    async def get_user_by_email(self, email: str) -> User | None:
        return (
            await self._session.execute(
                select(User).where(User.email == email, User.deleted_at.is_(None))
            )
        ).scalar_one_or_none()

    async def get_user(self, user_id: UUID) -> User | None:
        return (
            await self._session.execute(
                select(User).where(User.id == user_id, User.deleted_at.is_(None))
            )
        ).scalar_one_or_none()

    async def create_user(self, values: Mapping[str, Any]) -> User:
        user = User(**dict(values))
        self._session.add(user)
        await self._session.commit()
        await self._session.refresh(user)
        return user

    async def save_refresh_token(self, values: Mapping[str, Any]) -> RefreshToken:
        token = RefreshToken(**dict(values))
        self._session.add(token)
        await self._session.commit()
        await self._session.refresh(token)
        return token

    async def revoke_refresh_token(self, token_hash: str) -> None:
        token = (
            await self._session.execute(
                select(RefreshToken).where(RefreshToken.token_hash == token_hash)
            )
        ).scalar_one_or_none()
        if token is not None:
            token.revoked_at = token.updated_at
            await self._session.commit()

    async def create_api_key(self, values: Mapping[str, Any]) -> ApiKey:
        api_key = ApiKey(**dict(values))
        self._session.add(api_key)
        await self._session.commit()
        await self._session.refresh(api_key)
        return api_key
