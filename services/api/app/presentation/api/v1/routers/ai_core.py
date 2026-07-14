"""Enterprise AI Core APIs."""

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse

from app.application.ai.agents import agent_orchestrator, agent_registry
from app.application.ai.predictions import prediction_engine
from app.application.ai.prompts import prompt_registry
from app.application.ai.providers import model_provider_registry
from app.application.ai.schemas import (
    AgentDefinition,
    AgentRunRequest,
    AgentRunResponse,
    AiRunRequest,
    AiRunResponse,
    PredictionRequest,
    PredictionResult,
    PromptTemplate,
    VoiceRequest,
    VoiceResponse,
)
from app.application.ai.tools import ToolDefinition, tool_registry
from app.application.ai.voice import voice_service
from app.application.schemas import ApiEnvelope, UserRead
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/ai-core", tags=["AI Core"])


@router.get("/providers", response_model=ApiEnvelope[list[str]])
async def providers(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[str]]:
    return ApiEnvelope(data=model_provider_registry.list(), correlation_id=correlation_id)


@router.post("/runs", response_model=ApiEnvelope[AiRunResponse])
async def run_ai(
    payload: AiRunRequest,
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AiRunResponse]:
    provider = model_provider_registry.get(payload.provider)
    return ApiEnvelope(data=await provider.complete(payload), correlation_id=correlation_id)


@router.post("/runs/stream")
async def stream_ai(
    payload: AiRunRequest,
    _user: UserRead = Depends(require_permissions(Permission.READ)),
) -> StreamingResponse:
    provider = model_provider_registry.get(payload.provider)

    async def event_stream():
        async for event in provider.stream(payload):
            yield f"event: {event.type.value}\ndata: {event.model_dump_json()}\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")


@router.get("/prompts", response_model=ApiEnvelope[list[PromptTemplate]])
async def prompts(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[PromptTemplate]]:
    return ApiEnvelope(data=prompt_registry.list(), correlation_id=correlation_id)


@router.get("/tools", response_model=ApiEnvelope[list[ToolDefinition]])
async def tools(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[ToolDefinition]]:
    return ApiEnvelope(data=tool_registry.list(), correlation_id=correlation_id)


@router.get("/agents", response_model=ApiEnvelope[list[AgentDefinition]])
async def agents(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[AgentDefinition]]:
    return ApiEnvelope(data=agent_registry.list(), correlation_id=correlation_id)


@router.post("/agents/run", response_model=ApiEnvelope[AgentRunResponse])
async def run_agent(
    payload: AgentRunRequest,
    _user: UserRead = Depends(require_permissions(Permission.APPROVE_AI_ACTION)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[AgentRunResponse]:
    return ApiEnvelope(data=await agent_orchestrator.run(payload), correlation_id=correlation_id)


@router.post("/predictions", response_model=ApiEnvelope[PredictionResult])
async def predict(
    payload: PredictionRequest,
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[PredictionResult]:
    return ApiEnvelope(data=prediction_engine.forecast(payload), correlation_id=correlation_id)


@router.post("/voice", response_model=ApiEnvelope[VoiceResponse])
async def voice(
    payload: VoiceRequest,
    _user: UserRead = Depends(require_permissions(Permission.APPROVE_AI_ACTION)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[VoiceResponse]:
    return ApiEnvelope(data=await voice_service.run(payload), correlation_id=correlation_id)

