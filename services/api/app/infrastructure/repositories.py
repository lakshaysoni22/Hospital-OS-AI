"""Repository implementations."""

from collections.abc import Mapping, Sequence
from datetime import UTC, datetime
from typing import Any
from uuid import UUID

from sqlalchemy import Select, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.domain.exceptions import NotFoundError
from app.infrastructure.models import MODEL_BY_RESOURCE, ResourceModel


class SqlAlchemyRepository:
    def __init__(self, session: AsyncSession, resource: str) -> None:
        self._session = session
        self._resource = resource
        self._model = self._resolve_model(resource)

    @staticmethod
    def _resolve_model(resource: str) -> type[ResourceModel]:
        try:
            return MODEL_BY_RESOURCE[resource]
        except KeyError as exc:
            raise NotFoundError(f"Unknown resource '{resource}'") from exc

    async def list(
        self,
        *,
        limit: int,
        offset: int,
        sort: str,
        order: str,
        q: str | None = None,
        filters: Mapping[str, Any] | None = None,
    ) -> tuple[Sequence[ResourceModel], int]:
        stmt = self._base_select()
        count_stmt = select(func.count()).select_from(self._model).where(self._model.deleted_at.is_(None))

        if q:
            query_filter = or_(
                self._model.name.ilike(f"%{q}%"),
                self._model.code.ilike(f"%{q}%"),
                self._model.status.ilike(f"%{q}%"),
            )
            stmt = stmt.where(query_filter)
            count_stmt = count_stmt.where(query_filter)

        for key, value in (filters or {}).items():
            if hasattr(self._model, key):
                column = getattr(self._model, key)
                stmt = stmt.where(column == value)
                count_stmt = count_stmt.where(column == value)

        sort_column = getattr(self._model, sort, self._model.created_at)
        stmt = stmt.order_by(sort_column.asc() if order == "asc" else sort_column.desc())
        stmt = stmt.offset(offset).limit(limit)

        rows = (await self._session.execute(stmt)).scalars().all()
        total = int((await self._session.execute(count_stmt)).scalar_one())
        return rows, total

    async def get(self, entity_id: UUID) -> ResourceModel:
        row = (
            await self._session.execute(
                self._base_select().where(self._model.id == entity_id)
            )
        ).scalar_one_or_none()
        if row is None:
            raise NotFoundError(f"{self._resource} record not found")
        return row

    async def create(self, values: Mapping[str, Any]) -> ResourceModel:
        payload = self._expand_model_columns(values)
        row = self._model(**payload)
        self._session.add(row)
        await self._session.flush()
        await self._session.refresh(row)
        return row

    async def update(self, entity_id: UUID, values: Mapping[str, Any]) -> ResourceModel:
        row = await self.get(entity_id)
        for key, value in self._expand_model_columns(values).items():
            if value is not None and hasattr(row, key):
                setattr(row, key, value)
        await self._session.flush()
        await self._session.refresh(row)
        return row

    async def soft_delete(self, entity_id: UUID) -> None:
        row = await self.get(entity_id)
        row.deleted_at = datetime.now(UTC)
        await self._session.flush()

    def _base_select(self) -> Select[tuple[ResourceModel]]:
        return select(self._model).where(self._model.deleted_at.is_(None))

    def _expand_model_columns(self, values: Mapping[str, Any]) -> dict[str, Any]:
        payload = dict(values)
        attributes = payload.get("attributes")
        if isinstance(attributes, dict):
            for key, value in attributes.items():
                if hasattr(self._model, key) and key not in payload:
                    payload[key] = value
        return payload
