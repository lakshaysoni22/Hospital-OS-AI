"""Schemas for AI Core, agent orchestration, tools, RAG, streaming, and voice."""

from datetime import UTC, datetime
from decimal import Decimal
from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from pydantic import BaseModel, Field, computed_field

from app.domain.enums import AiCapability


class AiProviderKind(StrEnum):
    OPENAI = "openai"
    AZURE_OPENAI = "azure_openai"
    ANTHROPIC = "anthropic"
    GOOGLE = "google"
    OLLAMA = "ollama"
    HOSPITAL_RULES = "hospital_rules"


class AiRiskLevel(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    BLOCKED = "blocked"


class AiStreamEventType(StrEnum):
    STARTED = "started"
    REASONING = "reasoning"
    TOOL_CALL = "tool_call"
    TOOL_RESULT = "tool_result"
    TOKEN = "token"
    COMPLETED = "completed"
    FAILED = "failed"


class AiAgentId(StrEnum):
    CHIEF_HOSPITAL = "chief_hospital"
    EMERGENCY = "emergency"
    ICU = "icu"
    BED_MANAGEMENT = "bed_management"
    DOCTOR_SCHEDULING = "doctor_scheduling"
    PATIENT_CARE = "patient_care"
    PHARMACY = "pharmacy"
    LABORATORY = "laboratory"
    RADIOLOGY = "radiology"
    BILLING = "billing"
    INVENTORY = "inventory"
    OPERATIONS = "operations"
    ANALYTICS = "analytics"
    EXECUTIVE_REPORTING = "executive_reporting"
    SECURITY_MONITORING = "security_monitoring"
    COMPLIANCE = "compliance"
    NOTIFICATION = "notification"


class AiMessage(BaseModel):
    role: str = Field(pattern="^(system|user|assistant|tool)$")
    content: str = Field(min_length=1)
    name: str | None = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class AiToolCall(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    tool_name: str
    arguments: dict[str, Any] = Field(default_factory=dict)


class AiToolResult(BaseModel):
    call_id: UUID
    tool_name: str
    output: dict[str, Any]
    success: bool = True
    latency_ms: int = Field(default=0, ge=0)


class AiUsage(BaseModel):
    input_tokens: int = Field(default=0, ge=0)
    output_tokens: int = Field(default=0, ge=0)
    cached_tokens: int = Field(default=0, ge=0)
    cost_usd: Decimal = Decimal("0")

    @computed_field
    @property
    def total_tokens(self) -> int:
        return self.input_tokens + self.output_tokens


class AiRunRequest(BaseModel):
    capability: AiCapability = AiCapability.COPILOT
    prompt: str = Field(min_length=1, max_length=12000)
    hospital_id: UUID | None = None
    patient_id: UUID | None = None
    session_id: str | None = None
    context: dict[str, Any] = Field(default_factory=dict)
    messages: list[AiMessage] = Field(default_factory=list)
    stream: bool = False
    model: str | None = None
    provider: str | None = None


class AiRunResponse(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    provider: str
    model: str
    capability: AiCapability
    content: str
    risk_level: AiRiskLevel = AiRiskLevel.LOW
    confidence: Decimal = Field(default=Decimal("0.85"), ge=0, le=1)
    citations: list[str] = Field(default_factory=list)
    tool_results: list[AiToolResult] = Field(default_factory=list)
    usage: AiUsage = Field(default_factory=AiUsage)
    metadata: dict[str, Any] = Field(default_factory=dict)
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class AiStreamEvent(BaseModel):
    type: AiStreamEventType
    run_id: UUID
    content: str | None = None
    data: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class PromptTemplate(BaseModel):
    key: str
    version: str
    description: str
    template: str
    required_variables: set[str] = Field(default_factory=set)
    safety_tags: set[str] = Field(default_factory=set)


class MemoryRecord(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    scope: str
    key: str
    value: dict[str, Any]
    sensitivity: str = "internal"
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    expires_at: datetime | None = None


class KnowledgeDocument(BaseModel):
    id: str
    title: str
    body: str
    source: str
    tags: set[str] = Field(default_factory=set)
    effective_at: datetime | None = None


class RetrievalResult(BaseModel):
    document: KnowledgeDocument
    score: float = Field(ge=0)
    matched_terms: list[str] = Field(default_factory=list)


class AgentDefinition(BaseModel):
    id: AiAgentId
    name: str
    mission: str
    prompt_key: str
    tools: list[str]
    can_delegate_to: list[AiAgentId] = Field(default_factory=list)
    escalation_policy: str


class AgentRunRequest(BaseModel):
    agent_id: AiAgentId = AiAgentId.CHIEF_HOSPITAL
    objective: str = Field(min_length=1, max_length=8000)
    hospital_id: UUID | None = None
    context: dict[str, Any] = Field(default_factory=dict)
    allowed_tools: set[str] | None = None


class AgentRunResponse(BaseModel):
    agent_id: AiAgentId
    objective: str
    answer: str
    plan: list[str]
    tool_results: list[AiToolResult]
    delegated_to: list[AiAgentId] = Field(default_factory=list)
    risk_level: AiRiskLevel = AiRiskLevel.LOW
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class PredictionKind(StrEnum):
    PATIENT_INFLOW = "patient_inflow"
    EMERGENCY_DEMAND = "emergency_demand"
    ICU_OCCUPANCY = "icu_occupancy"
    BED_DEMAND = "bed_demand"
    MEDICINE_SHORTAGE = "medicine_shortage"
    STAFF_SHORTAGE = "staff_shortage"
    APPOINTMENT_LOAD = "appointment_load"
    EQUIPMENT_MAINTENANCE = "equipment_maintenance"


class PredictionRequest(BaseModel):
    kind: PredictionKind
    horizon_hours: int = Field(default=24, ge=1, le=720)
    current_value: float = Field(ge=0)
    capacity: float | None = Field(default=None, gt=0)
    recent_values: list[float] = Field(default_factory=list, max_length=168)
    context: dict[str, Any] = Field(default_factory=dict)


class PredictionResult(BaseModel):
    kind: PredictionKind
    forecast_value: float
    confidence: Decimal = Field(ge=0, le=1)
    risk_level: AiRiskLevel
    drivers: list[str]
    recommendations: list[str]


class VoiceOperation(StrEnum):
    SPEECH_TO_TEXT = "speech_to_text"
    TEXT_TO_SPEECH = "text_to_speech"


class VoiceRequest(BaseModel):
    operation: VoiceOperation
    content_type: str
    text: str | None = None
    audio_object_key: str | None = None
    language: str = "en"


class VoiceResponse(BaseModel):
    operation: VoiceOperation
    transcript: str | None = None
    audio_object_key: str | None = None
    provider: str
    metadata: dict[str, Any] = Field(default_factory=dict)

