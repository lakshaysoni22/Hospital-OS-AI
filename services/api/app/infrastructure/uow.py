"""SQLAlchemy unit-of-work implementation."""

from types import TracebackType

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker

from app.infrastructure.database import AsyncSessionFactory
from app.infrastructure.repositories import SqlAlchemyRepository


class SqlAlchemyUnitOfWork:
    def __init__(self, session_factory: async_sessionmaker[AsyncSession] = AsyncSessionFactory) -> None:
        self._session_factory = session_factory
        self.session: AsyncSession | None = None

    async def __aenter__(self) -> "SqlAlchemyUnitOfWork":
        self.session = self._session_factory()
        return self

    async def __aexit__(
        self,
        exc_type: type[BaseException] | None,
        exc: BaseException | None,
        traceback: TracebackType | None,
    ) -> None:
        if self.session is None:
            return
        if exc is not None:
            await self.rollback()
        await self.session.close()
        self.session = None

    def repository(self, resource: str) -> SqlAlchemyRepository:
        if self.session is None:
            raise RuntimeError("Unit of work session is not active")
        return SqlAlchemyRepository(self.session, resource)

    async def commit(self) -> None:
        if self.session is None:
            raise RuntimeError("Unit of work session is not active")
        await self.session.commit()

    async def rollback(self) -> None:
        if self.session is None:
            raise RuntimeError("Unit of work session is not active")
        await self.session.rollback()
