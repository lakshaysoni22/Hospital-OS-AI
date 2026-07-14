"""Schemas for enterprise healthcare workflows."""

from datetime import UTC, datetime
from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from pydantic import BaseModel, Field


class WorkflowType(StrEnum):
    PATIENT_JOURNEY = "patient_journey"
    OPD = "opd"
    IPD = "ipd"
    EMERGENCY = "emergency"
    AMBULANCE = "ambulance"
    DOCTOR = "doctor"
    NURSE = "nurse"
    LABORATORY = "laboratory"
    RADIOLOGY = "radiology"
    PHARMACY = "pharmacy"
    SURGERY = "surgery"
    ICU = "icu"
    BED_MANAGEMENT = "bed_management"
    BILLING = "billing"
    INSURANCE = "insurance"
    INVENTORY = "inventory"
    ADMINISTRATION = "administration"


class WorkflowStatus(StrEnum):
    ACTIVE = "active"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    BLOCKED = "blocked"


class WorkflowStep(BaseModel):
    key: str
    label: str
    required_permissions: set[str] = Field(default_factory=set)
    notification_events: list[str] = Field(default_factory=list)
    audit_action: str = "update"
    ai_assistance: list[str] = Field(default_factory=list)
    validation_rules: list[str] = Field(default_factory=list)


class WorkflowTransition(BaseModel):
    from_step: str
    to_step: str
    event: str
    required_permissions: set[str] = Field(default_factory=set)
    business_rules: list[str] = Field(default_factory=list)


class WorkflowDefinition(BaseModel):
    type: WorkflowType
    name: str
    description: str
    initial_step: str
    terminal_steps: set[str]
    steps: list[WorkflowStep]
    transitions: list[WorkflowTransition]


class WorkflowTimelineEntry(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    event: str
    from_step: str | None = None
    to_step: str | None = None
    actor_id: UUID | None = None
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class WorkflowInstance(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    workflow_type: WorkflowType
    subject_id: UUID | None = None
    status: WorkflowStatus = WorkflowStatus.ACTIVE
    current_step: str
    context: dict[str, Any] = Field(default_factory=dict)
    timeline: list[WorkflowTimelineEntry] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class WorkflowStartRequest(BaseModel):
    workflow_type: WorkflowType
    subject_id: UUID | None = None
    context: dict[str, Any] = Field(default_factory=dict)


class WorkflowAdvanceRequest(BaseModel):
    event: str
    actor_id: UUID | None = None
    payload: dict[str, Any] = Field(default_factory=dict)
    permissions: set[str] = Field(default_factory=set)


class WorkflowEngineEvent(BaseModel):
    event_type: str
    workflow_id: UUID
    workflow_type: WorkflowType
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

