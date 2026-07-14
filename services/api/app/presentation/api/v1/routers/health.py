"""Health, readiness, liveness, and metrics endpoints."""

from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession
from starlette.responses import Response

from app.application.schemas import ApiEnvelope
from app.infrastructure.cache import create_redis_client
from app.infrastructure.database import get_session

try:
    from prometheus_client import CONTENT_TYPE_LATEST, generate_latest
except ModuleNotFoundError:
    CONTENT_TYPE_LATEST = "text/plain; version=0.0.4; charset=utf-8"

    def generate_latest() -> bytes:
        return b'hospitalos_api_info{service="hospitalos-api"} 1\n'

router = APIRouter(tags=["Observability"])


@router.get("/health", response_model=ApiEnvelope[dict[str, str]])
async def health() -> ApiEnvelope[dict[str, str]]:
    return ApiEnvelope(data={"status": "ok", "service": "hospitalos-api"})


@router.get("/live", response_model=ApiEnvelope[dict[str, str]])
async def liveness() -> ApiEnvelope[dict[str, str]]:
    return ApiEnvelope(data={"status": "live"})


@router.get("/ready", response_model=ApiEnvelope[dict[str, str]])
async def readiness(session: AsyncSession = Depends(get_session)) -> ApiEnvelope[dict[str, str]]:
    await session.execute(text("select 1"))
    redis = create_redis_client()
    try:
        await redis.ping()
    finally:
        await redis.aclose()
    return ApiEnvelope(data={"database": "ready", "redis": "ready"})


@router.get("/metrics", include_in_schema=False)
async def metrics() -> Response:
    return Response(generate_latest(), media_type=CONTENT_TYPE_LATEST)
