"""State-machine workflow engine with timeline, validation, and events."""

from datetime import UTC, datetime
from typing import Protocol
from uuid import UUID

from app.application.workflows.definitions import workflow_definitions
from app.application.workflows.schemas import (
    WorkflowAdvanceRequest,
    WorkflowDefinition,
    WorkflowEngineEvent,
    WorkflowInstance,
    WorkflowStartRequest,
    WorkflowStatus,
    WorkflowTimelineEntry,
    WorkflowTransition,
    WorkflowType,
)
from app.domain.exceptions import BusinessRuleError, NotFoundError


class WorkflowRepository(Protocol):
    async def save(self, instance: WorkflowInstance) -> WorkflowInstance: ...

    async def get(self, workflow_id: UUID) -> WorkflowInstance: ...

    async def list(self) -> list[WorkflowInstance]: ...


class LocalWorkflowRepository:
    def __init__(self) -> None:
        self._instances: dict[UUID, WorkflowInstance] = {}

    async def save(self, instance: WorkflowInstance) -> WorkflowInstance:
        instance.updated_at = datetime.now(UTC)
        self._instances[instance.id] = instance
        return instance

    async def get(self, workflow_id: UUID) -> WorkflowInstance:
        try:
            return self._instances[workflow_id]
        except KeyError as exc:
            raise NotFoundError("Workflow instance was not found", details={"workflow_id": str(workflow_id)}) from exc

    async def list(self) -> list[WorkflowInstance]:
        return sorted(self._instances.values(), key=lambda instance: instance.updated_at, reverse=True)


class WorkflowEngine:
    def __init__(self, repository: WorkflowRepository) -> None:
        self._repository = repository
        self._events: list[WorkflowEngineEvent] = []

    def definitions(self) -> list[WorkflowDefinition]:
        return sorted(workflow_definitions.values(), key=lambda item: item.type.value)

    def definition(self, workflow_type: WorkflowType) -> WorkflowDefinition:
        return workflow_definitions[workflow_type]

    async def start(self, request: WorkflowStartRequest, *, actor_id: UUID | None = None) -> WorkflowInstance:
        definition = self.definition(request.workflow_type)
        instance = WorkflowInstance(
            workflow_type=request.workflow_type,
            subject_id=request.subject_id,
            current_step=definition.initial_step,
            context=request.context,
            timeline=[
                WorkflowTimelineEntry(
                    event="workflow_started",
                    to_step=definition.initial_step,
                    actor_id=actor_id,
                    payload=request.context,
                )
            ],
        )
        await self._repository.save(instance)
        self._events.append(
            WorkflowEngineEvent(
                event_type="workflow.started",
                workflow_id=instance.id,
                workflow_type=instance.workflow_type,
                payload={"current_step": instance.current_step},
            )
        )
        return instance

    async def advance(self, workflow_id: UUID, request: WorkflowAdvanceRequest) -> WorkflowInstance:
        instance = await self._repository.get(workflow_id)
        if instance.status is not WorkflowStatus.ACTIVE:
            raise BusinessRuleError("Workflow is not active", details={"status": instance.status.value})
        definition = self.definition(instance.workflow_type)
        transition = self._find_transition(definition, instance.current_step, request.event)
        missing_permissions = transition.required_permissions.difference(request.permissions)
        if missing_permissions:
            raise BusinessRuleError(
                "Workflow transition permissions are missing",
                details={"missing_permissions": sorted(missing_permissions)},
            )
        previous_step = instance.current_step
        instance.current_step = transition.to_step
        instance.timeline.append(
            WorkflowTimelineEntry(
                event=request.event,
                from_step=previous_step,
                to_step=transition.to_step,
                actor_id=request.actor_id,
                payload=request.payload,
            )
        )
        if transition.to_step in definition.terminal_steps:
            instance.status = WorkflowStatus.COMPLETED
        await self._repository.save(instance)
        self._events.append(
            WorkflowEngineEvent(
                event_type=f"{instance.workflow_type.value}.{request.event}",
                workflow_id=instance.id,
                workflow_type=instance.workflow_type,
                payload={"from_step": previous_step, "to_step": transition.to_step, **request.payload},
            )
        )
        return instance

    async def get(self, workflow_id: UUID) -> WorkflowInstance:
        return await self._repository.get(workflow_id)

    async def list_instances(self) -> list[WorkflowInstance]:
        return await self._repository.list()

    def events(self) -> list[WorkflowEngineEvent]:
        return list(self._events)

    def _find_transition(
        self,
        definition: WorkflowDefinition,
        current_step: str,
        event: str,
    ) -> WorkflowTransition:
        for transition in definition.transitions:
            if transition.from_step == current_step and transition.event == event:
                return transition
        raise BusinessRuleError(
            "Workflow transition is not allowed",
            details={"workflow": definition.type.value, "current_step": current_step, "event": event},
        )


workflow_repository = LocalWorkflowRepository()
workflow_engine = WorkflowEngine(workflow_repository)

