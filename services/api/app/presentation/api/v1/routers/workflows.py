"""Healthcare workflow APIs."""

from uuid import UUID

from fastapi import APIRouter, Depends

from app.application.schemas import ApiEnvelope, UserRead
from app.application.workflows.engine import workflow_engine
from app.application.workflows.schemas import (
    WorkflowAdvanceRequest,
    WorkflowDefinition,
    WorkflowEngineEvent,
    WorkflowInstance,
    WorkflowStartRequest,
)
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, require_permissions

router = APIRouter(prefix="/workflows", tags=["Healthcare Workflows"])


@router.get("/definitions", response_model=ApiEnvelope[list[WorkflowDefinition]])
async def definitions(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[WorkflowDefinition]]:
    return ApiEnvelope(data=workflow_engine.definitions(), correlation_id=correlation_id)


@router.post("/instances", response_model=ApiEnvelope[WorkflowInstance], status_code=201)
async def start_workflow(
    payload: WorkflowStartRequest,
    user: UserRead = Depends(require_permissions(Permission.WRITE)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[WorkflowInstance]:
    return ApiEnvelope(data=await workflow_engine.start(payload, actor_id=user.id), correlation_id=correlation_id)


@router.get("/instances", response_model=ApiEnvelope[list[WorkflowInstance]])
async def instances(
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[WorkflowInstance]]:
    return ApiEnvelope(data=await workflow_engine.list_instances(), correlation_id=correlation_id)


@router.get("/instances/{workflow_id}", response_model=ApiEnvelope[WorkflowInstance])
async def get_instance(
    workflow_id: UUID,
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[WorkflowInstance]:
    return ApiEnvelope(data=await workflow_engine.get(workflow_id), correlation_id=correlation_id)


@router.post("/instances/{workflow_id}/advance", response_model=ApiEnvelope[WorkflowInstance])
async def advance_workflow(
    workflow_id: UUID,
    payload: WorkflowAdvanceRequest,
    _user: UserRead = Depends(require_permissions(Permission.WRITE)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[WorkflowInstance]:
    return ApiEnvelope(data=await workflow_engine.advance(workflow_id, payload), correlation_id=correlation_id)


@router.get("/events", response_model=ApiEnvelope[list[WorkflowEngineEvent]])
async def workflow_events(
    _user: UserRead = Depends(require_permissions(Permission.VIEW_AUDIT_LOG)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[WorkflowEngineEvent]]:
    return ApiEnvelope(data=workflow_engine.events(), correlation_id=correlation_id)

