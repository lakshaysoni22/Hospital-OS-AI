"""Configuration and environment loading."""

from functools import lru_cache

from pydantic import Field, PostgresDsn, RedisDsn, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(".env", ".env.local"),
        env_file_encoding="utf-8",
        env_prefix="HOSPITALOS_",
        extra="ignore",
    )

    app_name: str = "HospitalOS AI API"
    environment: str = "development"
    api_v1_prefix: str = "/api/v1"
    debug: bool = False
    cors_origins: list[str] = Field(default_factory=lambda: ["http://localhost:3000"])

    database_url: PostgresDsn | str = "postgresql+asyncpg://hospitalos:hospitalos@localhost:5432/hospitalos"
    redis_url: RedisDsn | str = "redis://localhost:6379/0"
    rabbitmq_url: str = "amqp://guest:guest@localhost:5672//"

    jwt_issuer: str = "hospitalos-ai"
    jwt_audience: str = "hospitalos-api"
    jwt_secret: SecretStr = SecretStr("change-me-in-production")
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 15
    refresh_token_days: int = 14

    storage_root: str = "./var/storage"
    max_upload_bytes: int = 1024 * 1024 * 200

    ai_default_provider: str = "hospital_rules"
    metrics_enabled: bool = True


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
