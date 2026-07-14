"""Demo mode APIs."""

from fastapi import APIRouter, Depends

from app.application.demo.engine import demo_engine
from app.application.demo.schemas import (
    DemoControlRequest,
    DemoEvent,
    DemoScenarioRequest,
    DemoScriptStep,
    DemoStatus,
    PresentationMode,
)
from app.application.schemas import ApiEnvelope, UserRead
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/demo", tags=["Demo Mode"])


@router.get("/status", response_model=ApiEnvelope[DemoStatus])
async def status(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.status(), correlation_id=correlation_id)


@router.post("/enable", response_model=ApiEnvelope[DemoStatus])
async def enable(
    payload: DemoControlRequest,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.enable(payload), correlation_id=correlation_id)


@router.post("/disable", response_model=ApiEnvelope[DemoStatus])
async def disable(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.disable(), correlation_id=correlation_id)


@router.post("/pause", response_model=ApiEnvelope[DemoStatus])
async def pause(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.pause(), correlation_id=correlation_id)


@router.post("/resume", response_model=ApiEnvelope[DemoStatus])
async def resume(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.resume(), correlation_id=correlation_id)


@router.post("/reset", response_model=ApiEnvelope[DemoStatus])
async def reset(
    payload: DemoControlRequest,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.reset(payload), correlation_id=correlation_id)


@router.post("/replay", response_model=ApiEnvelope[DemoStatus])
async def replay(
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[DemoStatus]:
    return ApiEnvelope(data=demo_engine.replay(), correlation_id=correlation_id)


@router.post("/scenarios", response_model=ApiEnvelope[list[DemoEvent]])
async def scenario(
    payload: DemoScenarioRequest,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[DemoEvent]]:
    return ApiEnvelope(data=demo_engine.scenario(payload), correlation_id=correlation_id)


@router.get("/timeline", response_model=ApiEnvelope[list[DemoEvent]])
async def timeline(
    limit: int = 100,
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[DemoEvent]]:
    return ApiEnvelope(data=demo_engine.timeline(limit=limit), correlation_id=correlation_id)


@router.post("/presentation-mode", response_model=ApiEnvelope[PresentationMode])
async def presentation_mode(
    enabled: bool,
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_SETTINGS)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[PresentationMode]:
    return ApiEnvelope(data=demo_engine.presentation_mode(enabled), correlation_id=correlation_id)


@router.get("/script", response_model=ApiEnvelope[list[DemoScriptStep]])
async def script(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[DemoScriptStep]]:
    return ApiEnvelope(data=demo_engine.demo_script(), correlation_id=correlation_id)

