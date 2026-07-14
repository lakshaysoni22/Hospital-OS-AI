"""Schemas for integration gateway, connectors, and webhooks."""

from datetime import UTC, datetime
from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from pydantic import BaseModel, Field


class ConnectorType(StrEnum):
    OPENAI = "openai"
    FHIR = "fhir"
    HL7 = "hl7"
    EMAIL = "email"
    SMS = "sms"
    PUSH = "push"
    VIDEO = "video"
    MAPS = "maps"
    PAYMENTS = "payments"
    INSURANCE = "insurance"
    STORAGE = "storage"
    SEARCH = "search"
    CACHE = "cache"
    MESSAGE_BROKER = "message_broker"
    WEBHOOK = "webhook"


class ConnectorStatus(StrEnum):
    ENABLED = "enabled"
    DISABLED = "disabled"
    DEGRADED = "degraded"
    FAILED = "failed"


class ConnectorDefinition(BaseModel):
    id: str
    type: ConnectorType
    name: str
    version: str
    status: ConnectorStatus = ConnectorStatus.ENABLED
    capabilities: set[str] = Field(default_factory=set)
    health_check_path: str | None = None


class IntegrationRequest(BaseModel):
    connector_id: str
    operation: str
    payload: dict[str, Any] = Field(default_factory=dict)
    idempotency_key: str | None = None
    correlation_id: str | None = None


class IntegrationResponse(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    connector_id: str
    operation: str
    accepted: bool
    status: str
    payload: dict[str, Any] = Field(default_factory=dict)
    processed_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class WebhookEnvelope(BaseModel):
    source: str
    event_type: str
    payload: dict[str, Any]
    signature: str | None = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(UTC))
    idempotency_key: str | None = None


class CircuitState(StrEnum):
    CLOSED = "closed"
    OPEN = "open"
    HALF_OPEN = "half_open"


class ConnectorHealth(BaseModel):
    connector_id: str
    status: ConnectorStatus
    circuit_state: CircuitState
    consecutive_failures: int
    checked_at: datetime = Field(default_factory=lambda: datetime.now(UTC))

