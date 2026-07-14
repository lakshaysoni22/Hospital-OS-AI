"""Provider-neutral AI module endpoints."""

from fastapi import APIRouter, Depends

from app.application.schemas import AiCapability, AiRequest, AiResponse, ApiEnvelope, UserRead
from app.application.services import AiApplicationService
from app.domain.enums import Permission
from app.presentation.dependencies import get_ai_service, get_correlation_id, require_permissions

router = APIRouter(prefix="/ai", tags=["AI"])


async def _run_ai(
    capability: AiCapability,
    payload: AiRequest,
    service: AiApplicationService,
    user: UserRead,
    correlation_id: str | None,
) -> ApiEnvelope[AiResponse]:
    request = payload.model_copy(update={"capability": capability})
    return ApiEnvelope(
        data=await service.run(request, actor_id=user.id, correlation_id=correlation_id),
        correlation_id=correlation_id,
    )


@router.post("/copilot", response_model=ApiEnvelope[AiResponse])
async def copilot(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.APPROVE_AI_ACTION)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.COPILOT, payload, service, user, correlation_id)


@router.post("/nlq", response_model=ApiEnvelope[AiResponse])
async def natural_language_query(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.NATURAL_LANGUAGE_QUERY, payload, service, user, correlation_id)


@router.post("/medical-summary", response_model=ApiEnvelope[AiResponse])
async def medical_summary(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_CLINICAL)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.MEDICAL_SUMMARY, payload, service, user, correlation_id)


@router.post("/report-generator", response_model=ApiEnvelope[AiResponse])
async def report_generator(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.REPORT_GENERATION, payload, service, user, correlation_id)


@router.post("/prediction", response_model=ApiEnvelope[AiResponse])
async def prediction_engine(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.PREDICTION, payload, service, user, correlation_id)


@router.post("/scheduling-assistant", response_model=ApiEnvelope[AiResponse])
async def scheduling_assistant(
    payload: AiRequest,
    service: AiApplicationService = Depends(get_ai_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_CLINICAL)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiResponse]:
    return await _run_ai(AiCapability.SCHEDULING, payload, service, user, correlation_id)
