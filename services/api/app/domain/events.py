"""Domain event primitives."""

from dataclasses import dataclass, field
from datetime import UTC, datetime
from typing import Any
from uuid import UUID, uuid4


@dataclass(frozen=True, slots=True)
class DomainEvent:
    event_type: str
    aggregate_id: UUID
    actor_id: UUID | None = None
    payload: dict[str, Any] = field(default_factory=dict)
    event_id: UUID = field(default_factory=uuid4)
    occurred_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    correlation_id: str | None = None


class DomainEvents:
    USER_CREATED = "user.created"
    AUTH_LOGIN_SUCCEEDED = "auth.login_succeeded"
    AUTH_LOGIN_FAILED = "auth.login_failed"
    PATIENT_UPDATED = "patient.updated"
    BED_STATUS_CHANGED = "bed.status_changed"
    ROOM_STATUS_CHANGED = "room.status_changed"
    EMERGENCY_ALERT_CREATED = "emergency.alert_created"
    AMBULANCE_LOCATION_UPDATED = "ambulance.location_updated"
    NOTIFICATION_QUEUED = "notification.queued"
    REPORT_REQUESTED = "report.requested"
    AI_INTERACTION_RECORDED = "ai.interaction_recorded"
    AUDIT_EVENT_RECORDED = "audit.event_recorded"
