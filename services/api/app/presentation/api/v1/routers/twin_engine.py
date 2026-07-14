"""Digital Twin Engine APIs."""

from fastapi import APIRouter, Depends

from app.application.digital_twin.engine import digital_twin_engine
from app.application.digital_twin.schemas import (
    HeatmapKind,
    HeatmapResponse,
    SimulationRequest,
    SimulationResult,
    TwinAnalytics,
    TwinEvent,
    TwinSnapshot,
    TwinTelemetry,
)
from app.application.schemas import ApiEnvelope, UserRead
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/twin-engine", tags=["Digital Twin Engine"])


@router.get("/snapshot", response_model=ApiEnvelope[TwinSnapshot])
async def snapshot(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TwinSnapshot]:
    return ApiEnvelope(data=digital_twin_engine.snapshot(), correlation_id=correlation_id)


@router.get("/analytics", response_model=ApiEnvelope[TwinAnalytics])
async def analytics(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TwinAnalytics]:
    return ApiEnvelope(data=digital_twin_engine.analytics(), correlation_id=correlation_id)


@router.get("/heatmaps/{kind}", response_model=ApiEnvelope[HeatmapResponse])
async def heatmap(
    kind: HeatmapKind,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[HeatmapResponse]:
    return ApiEnvelope(data=digital_twin_engine.heatmap(kind), correlation_id=correlation_id)


@router.post("/events", response_model=ApiEnvelope[TwinEvent], status_code=201)
async def ingest_event(
    payload: TwinEvent,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TwinEvent]:
    return ApiEnvelope(data=digital_twin_engine.ingest_event(payload), correlation_id=correlation_id)


@router.post("/telemetry", response_model=ApiEnvelope[TwinTelemetry], status_code=201)
async def ingest_telemetry(
    payload: TwinTelemetry,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[TwinTelemetry]:
    return ApiEnvelope(data=digital_twin_engine.ingest_telemetry(payload), correlation_id=correlation_id)


@router.post("/simulations", response_model=ApiEnvelope[SimulationResult])
async def simulate(
    payload: SimulationRequest,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[SimulationResult]:
    return ApiEnvelope(data=digital_twin_engine.simulate(payload), correlation_id=correlation_id)


@router.get("/timeline", response_model=ApiEnvelope[list[TwinEvent]])
async def timeline(
    limit: int = 100,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[TwinEvent]]:
    return ApiEnvelope(data=digital_twin_engine.replay(limit=limit), correlation_id=correlation_id)

