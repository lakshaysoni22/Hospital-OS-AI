"""Memory abstractions for AI sessions, agents, and hospital context."""

from datetime import UTC, datetime
from typing import Protocol

from app.application.ai.schemas import MemoryRecord


class MemoryStore(Protocol):
    async def put(self, record: MemoryRecord) -> MemoryRecord: ...

    async def get_scope(self, scope: str, *, limit: int = 50) -> list[MemoryRecord]: ...

    async def delete_expired(self) -> int: ...


class LocalMemoryStore:
    def __init__(self) -> None:
        self._records: dict[str, list[MemoryRecord]] = {}

    async def put(self, record: MemoryRecord) -> MemoryRecord:
        self._records.setdefault(record.scope, []).append(record)
        return record

    async def get_scope(self, scope: str, *, limit: int = 50) -> list[MemoryRecord]:
        now = datetime.now(UTC)
        records = [
            record
            for record in self._records.get(scope, [])
            if record.expires_at is None or record.expires_at > now
        ]
        return sorted(records, key=lambda record: record.created_at, reverse=True)[:limit]

    async def delete_expired(self) -> int:
        now = datetime.now(UTC)
        deleted = 0
        for scope, records in list(self._records.items()):
            kept = [record for record in records if record.expires_at is None or record.expires_at > now]
            deleted += len(records) - len(kept)
            self._records[scope] = kept
        return deleted


memory_store = LocalMemoryStore()

