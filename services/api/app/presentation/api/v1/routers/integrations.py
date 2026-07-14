"""Integration gateway APIs."""

from fastapi import APIRouter, Depends

from app.application.integrations.engine import integration_gateway
from app.application.integrations.schemas import (
    ConnectorDefinition,
    ConnectorHealth,
    IntegrationRequest,
    IntegrationResponse,
    WebhookEnvelope,
)
from app.application.schemas import ApiEnvelope, UserRead
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/integrations", tags=["Integrations"])


@router.get("/connectors", response_model=ApiEnvelope[list[ConnectorDefinition]])
async def connectors(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[ConnectorDefinition]]:
    return ApiEnvelope(data=integration_gateway.list_connectors(), correlation_id=correlation_id)


@router.get("/health", response_model=ApiEnvelope[list[ConnectorHealth]])
async def health(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[ConnectorHealth]]:
    return ApiEnvelope(data=integration_gateway.health(), correlation_id=correlation_id)


@router.post("/dispatch", response_model=ApiEnvelope[IntegrationResponse])
async def dispatch(
    payload: IntegrationRequest,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[IntegrationResponse]:
    return ApiEnvelope(data=await integration_gateway.dispatch(payload), correlation_id=correlation_id)


@router.post("/webhooks/incoming", response_model=ApiEnvelope[IntegrationResponse])
async def incoming_webhook(
    payload: WebhookEnvelope,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[IntegrationResponse]:
    return ApiEnvelope(data=await integration_gateway.accept_webhook(payload), correlation_id=correlation_id)

