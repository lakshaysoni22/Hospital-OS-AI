"""Schemas for HospitalOS AI Demo Mode."""

from datetime import UTC, datetime
from enum import StrEnum
from typing import Any
from uuid import UUID, uuid4

from pydantic import BaseModel, Field


class DemoState(StrEnum):
    DISABLED = "disabled"
    RUNNING = "running"
    PAUSED = "paused"
    REPLAYING = "replaying"


class DemoScenario(StrEnum):
    MASS_CASUALTY_EVENT = "mass_casualty_event"
    ROAD_ACCIDENT = "road_accident"
    CARDIAC_EMERGENCY = "cardiac_emergency"
    ICU_OVERLOAD = "icu_overload"
    HOSPITAL_FULL = "hospital_full"
    MEDICINE_SHORTAGE = "medicine_shortage"
    EQUIPMENT_FAILURE = "equipment_failure"
    POWER_OUTAGE = "power_outage"
    DISEASE_OUTBREAK = "disease_outbreak"
    FIRE_DRILL = "fire_drill"
    NETWORK_OUTAGE = "network_outage"
    AMBULANCE_DELAY = "ambulance_delay"


class DemoEvent(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    type: str
    title: str
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class DemoDatasetSummary(BaseModel):
    hospitals: int
    departments: int
    rooms: int
    beds: int
    doctors: int
    nurses: int
    patients: int
    appointments: int
    medicines: int
    ambulances: int
    events: int


class DemoStatus(BaseModel):
    state: DemoState
    seed: int
    started_at: datetime | None
    dataset: DemoDatasetSummary
    active_scenario: DemoScenario | None = None


class DemoControlRequest(BaseModel):
    seed: int = Field(default=4242, ge=1)


class DemoScenarioRequest(BaseModel):
    scenario: DemoScenario
    intensity: int = Field(default=3, ge=1, le=5)


class DemoScriptStep(BaseModel):
    minute: float
    title: str
    narration: str
    focus_route: str
    trigger: str | None = None


class PresentationMode(BaseModel):
    enabled: bool
    script: list[DemoScriptStep]

