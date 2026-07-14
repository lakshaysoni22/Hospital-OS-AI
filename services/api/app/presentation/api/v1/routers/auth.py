"""Authentication, sessions, RBAC, and API-key endpoints."""

from datetime import timedelta

from fastapi import APIRouter, Depends, Request

from app.application.auth_service import AuthService
from app.application.schemas import (
    ApiEnvelope,
    ApiKeyCreate,
    ApiKeyRead,
    LoginRequest,
    RefreshTokenRequest,
    TokenPair,
    UserCreate,
    UserRead,
)
from app.infrastructure.config import Settings, get_settings
from app.infrastructure.security import create_token, decode_token
from app.presentation.dependencies import get_auth_service, get_correlation_id, get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=ApiEnvelope[UserRead], status_code=201)
async def register(
    payload: UserCreate,
    service: AuthService = Depends(get_auth_service),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[UserRead]:
    data = await service.register(payload, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/login", response_model=ApiEnvelope[TokenPair])
async def login(
    payload: LoginRequest,
    request: Request,
    service: AuthService = Depends(get_auth_service),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TokenPair]:
    tokens = await service.login(
        email=payload.email,
        password=payload.password.get_secret_value(),
        user_agent=request.headers.get("user-agent"),
        ip_address=request.client.host if request.client else None,
        correlation_id=correlation_id,
    )
    return ApiEnvelope(data=tokens, correlation_id=correlation_id)


@router.post("/refresh", response_model=ApiEnvelope[TokenPair])
async def refresh_token(
    payload: RefreshTokenRequest,
    settings: Settings = Depends(get_settings),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TokenPair]:
    decoded = decode_token(payload.refresh_token, settings, expected_type="refresh")
    access_delta = timedelta(minutes=settings.access_token_minutes)
    access_token = create_token(
        subject=decoded["sub"],
        settings=settings,
        expires_delta=access_delta,
        token_type="access",
    )
    return ApiEnvelope(
        data=TokenPair(
            access_token=access_token,
            refresh_token=payload.refresh_token,
            expires_in=int(access_delta.total_seconds()),
        ),
        correlation_id=correlation_id,
    )


@router.get("/me", response_model=ApiEnvelope[UserRead])
async def me(
    current_user: UserRead = Depends(get_current_user),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[UserRead]:
    return ApiEnvelope(data=current_user, correlation_id=correlation_id)


@router.post("/api-keys", response_model=ApiEnvelope[dict[str, ApiKeyRead | str]], status_code=201)
async def create_api_key(
    payload: ApiKeyCreate,
    current_user: UserRead = Depends(get_current_user),
    service: AuthService = Depends(get_auth_service),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, ApiKeyRead | str]]:
    raw_key, key = await service.create_api_key(current_user.id, payload)
    return ApiEnvelope(data={"api_key": raw_key, "record": key}, correlation_id=correlation_id)
