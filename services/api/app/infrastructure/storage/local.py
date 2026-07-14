"""Local secure-file storage adapter for development and single-node deployments."""

from pathlib import Path
from urllib.parse import quote

from app.infrastructure.config import get_settings


class LocalStorageBackend:
    def __init__(self, root: str | None = None) -> None:
        self._root = Path(root or get_settings().storage_root).resolve()
        self._root.mkdir(parents=True, exist_ok=True)

    async def save(self, *, object_key: str, content: bytes, content_type: str) -> str:
        del content_type
        target = (self._root / object_key).resolve()
        if not str(target).startswith(str(self._root)):
            raise ValueError("Invalid object key")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        return object_key

    async def signed_url(self, *, object_key: str, expires_seconds: int = 900) -> str:
        return f"/api/v1/files/{quote(object_key)}?expires={expires_seconds}"
