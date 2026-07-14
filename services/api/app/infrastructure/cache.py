"""Redis cache adapter."""

from redis.asyncio import Redis

from app.infrastructure.config import get_settings


def create_redis_client() -> Redis:
    settings = get_settings()
    return Redis.from_url(str(settings.redis_url), decode_responses=True)
