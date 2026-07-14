"""Schemas for HospitalOS AI Digital Twin Engine."""

from datetime import UTC, datetime
from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from pydantic import BaseModel, Field


class TwinNodeType(StrEnum):
    HOSPITAL = "hospital"
    CAMPUS = "campus"
    BUILDING = "building"
    FLOOR = "floor"
    DEPARTMENT = "department"
    ROOM = "room"
    BED = "bed"
    DEVICE = "device"
    SENSOR = "sensor"
    PATIENT = "patient"
    DOCTOR = "doctor"
    NURSE = "nurse"
    AMBULANCE = "ambulance"
    PARKING = "parking"


class TwinStatus(StrEnum):
    IDLE = "idle"
    HEALTHY = "healthy"
    BUSY = "busy"
    CRITICAL = "critical"
    OFFLINE = "offline"
    MAINTENANCE = "maintenance"


class HeatmapKind(StrEnum):
    OCCUPANCY = "occupancy"
    EMERGENCY = "emergency"
    PATIENT_DENSITY = "patient_density"
    BED_RISK = "bed_risk"
    DEVICE_UTILIZATION = "device_utilization"
    WAITING_TIME = "waiting_time"


class SimulationScenario(StrEnum):
    MASS_CASUALTY = "mass_casualty"
    DISEASE_OUTBREAK = "disease_outbreak"
    ICU_OVERLOAD = "icu_overload"
    EQUIPMENT_FAILURE = "equipment_failure"
    POWER_OUTAGE = "power_outage"
    AMBULANCE_DELAY = "ambulance_delay"
    MEDICINE_SHORTAGE = "medicine_shortage"
    STAFF_SHORTAGE = "staff_shortage"
    PATIENT_SURGE = "patient_surge"


class TwinVector3(BaseModel):
    x: float
    y: float
    z: float


class TwinNode(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    type: TwinNodeType
    name: str
    status: TwinStatus = TwinStatus.HEALTHY
    parent_id: UUID | None = None
    position: TwinVector3 = Field(default_factory=lambda: TwinVector3(x=0, y=0, z=0))
    capacity: int | None = None
    occupancy: int | None = None
    risk_score: float = Field(default=0, ge=0, le=1)
    metadata: dict[str, Any] = Field(default_factory=dict)
    updated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class TwinRelationship(BaseModel):
    source_id: UUID
    target_id: UUID
    relationship_type: str
    metadata: dict[str, Any] = Field(default_factory=dict)


class TwinEvent(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    event_type: str
    node_id: UUID | None = None
    severity: TwinStatus = TwinStatus.HEALTHY
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class TwinTelemetry(BaseModel):
    node_id: UUID
    metric: str
    value: float
    unit: str
    recorded_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class HeatmapCell(BaseModel):
    node_id: UUID
    label: str
    value: float
    status: TwinStatus
    position: TwinVector3


class HeatmapResponse(BaseModel):
    kind: HeatmapKind
    generated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    cells: list[HeatmapCell]


class TwinSnapshot(BaseModel):
    generated_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    nodes: list[TwinNode]
    relationships: list[TwinRelationship]
    recent_events: list[TwinEvent]


class TwinAnalytics(BaseModel):
    hospital_health_score: int = Field(ge=0, le=100)
    occupancy_rate: float = Field(ge=0)
    critical_nodes: int = Field(ge=0)
    busy_nodes: int = Field(ge=0)
    recommendations: list[str]


class SimulationRequest(BaseModel):
    scenario: SimulationScenario
    intensity: int = Field(default=3, ge=1, le=5)
    duration_minutes: int = Field(default=30, ge=5, le=720)


class SimulationResult(BaseModel):
    scenario: SimulationScenario
    events: list[TwinEvent]
    analytics: TwinAnalytics
    recommendations: list[str]

