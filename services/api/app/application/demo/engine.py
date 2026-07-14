"""Enterprise demo engine with realistic seeded data and replayable scenarios."""

import random
from datetime import UTC, datetime, timedelta

from app.application.demo.schemas import (
    DemoControlRequest,
    DemoDatasetSummary,
    DemoEvent,
    DemoScenario,
    DemoScenarioRequest,
    DemoScriptStep,
    DemoState,
    DemoStatus,
    PresentationMode,
)
from app.domain.exceptions import BusinessRuleError

FIRST_NAMES = (
    "Aarav",
    "Asha",
    "Ishaan",
    "Meera",
    "Kabir",
    "Ananya",
    "Rohan",
    "Nisha",
    "Vihaan",
    "Priya",
)
LAST_NAMES = ("Sharma", "Verma", "Kapoor", "Mehta", "Rao", "Soni", "Iyer", "Khan", "Patel", "Gupta")
DEPARTMENTS = ("Emergency", "ICU", "OPD", "Laboratory", "Radiology", "Pharmacy", "Surgery", "Billing")
DIAGNOSES = (
    "acute coronary syndrome",
    "pneumonia",
    "fracture evaluation",
    "diabetes follow-up",
    "post-operative review",
    "asthma exacerbation",
    "dengue observation",
)


class DemoDataGenerator:
    def generate(self, seed: int) -> tuple[DemoDatasetSummary, list[DemoEvent]]:
        rng = random.Random(seed)
        beds = 820 + rng.randint(0, 160)
        rooms = beds // 3
        patients = 2600 + rng.randint(0, 1400)
        doctors = 210 + rng.randint(0, 60)
        nurses = 620 + rng.randint(0, 180)
        appointments = 1200 + rng.randint(0, 900)
        events = [
            DemoEvent(
                type="patient.arrived",
                title=f"{rng.choice(FIRST_NAMES)} {rng.choice(LAST_NAMES)} arrived for {rng.choice(DIAGNOSES)}",
                payload={"department": rng.choice(DEPARTMENTS), "priority": rng.choice(["low", "medium", "high"])},
                occurred_at=datetime.now(UTC) - timedelta(minutes=minutes),
            )
            for minutes in range(180, 0, -4)
        ]
        summary = DemoDatasetSummary(
            hospitals=1,
            departments=len(DEPARTMENTS),
            rooms=rooms,
            beds=beds,
            doctors=doctors,
            nurses=nurses,
            patients=patients,
            appointments=appointments,
            medicines=420 + rng.randint(0, 180),
            ambulances=18 + rng.randint(0, 8),
            events=len(events),
        )
        return summary, events


class DemoEngine:
    def __init__(self) -> None:
        self._generator = DemoDataGenerator()
        self._state = DemoState.DISABLED
        self._seed = 4242
        self._started_at: datetime | None = None
        self._active_scenario: DemoScenario | None = None
        self._dataset, self._events = self._generator.generate(self._seed)
        self._presentation_enabled = False

    def status(self) -> DemoStatus:
        return DemoStatus(
            state=self._state,
            seed=self._seed,
            started_at=self._started_at,
            dataset=self._dataset,
            active_scenario=self._active_scenario,
        )

    def enable(self, request: DemoControlRequest) -> DemoStatus:
        self._seed = request.seed
        self._dataset, self._events = self._generator.generate(request.seed)
        self._state = DemoState.RUNNING
        self._started_at = datetime.now(UTC)
        self._active_scenario = None
        self._events.append(DemoEvent(type="demo.enabled", title="Demo mode enabled"))
        return self.status()

    def disable(self) -> DemoStatus:
        self._state = DemoState.DISABLED
        self._active_scenario = None
        self._events.append(DemoEvent(type="demo.disabled", title="Demo mode disabled"))
        return self.status()

    def pause(self) -> DemoStatus:
        self._ensure_enabled()
        self._state = DemoState.PAUSED
        self._events.append(DemoEvent(type="demo.paused", title="Demo mode paused"))
        return self.status()

    def resume(self) -> DemoStatus:
        self._ensure_enabled(allow_paused=True)
        self._state = DemoState.RUNNING
        self._events.append(DemoEvent(type="demo.resumed", title="Demo mode resumed"))
        return self.status()

    def reset(self, request: DemoControlRequest) -> DemoStatus:
        return self.enable(request)

    def replay(self) -> DemoStatus:
        self._ensure_enabled(allow_paused=True)
        self._state = DemoState.REPLAYING
        self._events.append(DemoEvent(type="demo.replay_started", title="Demo timeline replay started"))
        return self.status()

    def scenario(self, request: DemoScenarioRequest) -> list[DemoEvent]:
        self._ensure_enabled()
        self._active_scenario = request.scenario
        generated = [
            DemoEvent(
                type=f"scenario.{request.scenario.value}",
                title=f"{request.scenario.value.replace('_', ' ').title()} signal {index + 1}",
                payload={
                    "intensity": request.intensity,
                    "department": self._scenario_department(request.scenario),
                    "ai_recommendation": self._scenario_recommendation(request.scenario),
                },
            )
            for index in range(request.intensity * 3)
        ]
        self._events.extend(generated)
        self._dataset.events = len(self._events)
        return generated

    def timeline(self, *, limit: int = 100) -> list[DemoEvent]:
        return sorted(self._events[-limit:], key=lambda event: event.occurred_at, reverse=True)

    def presentation_mode(self, enabled: bool) -> PresentationMode:
        self._presentation_enabled = enabled
        return PresentationMode(enabled=enabled, script=self.demo_script())

    def demo_script(self) -> list[DemoScriptStep]:
        return [
            DemoScriptStep(
                minute=0,
                title="Introduction",
                narration=(
                    "Position HospitalOS AI as the operating system and digital twin for a live hospital network."
                ),
                focus_route="/marketing",
            ),
            DemoScriptStep(
                minute=1,
                title="Hospital Overview",
                narration="Show executive KPIs, live occupancy, risk, revenue, and operational pulse.",
                focus_route="/dashboard",
            ),
            DemoScriptStep(
                minute=2,
                title="Digital Twin",
                narration="Open the 3D campus and show telemetry, department status, and AI network synchronization.",
                focus_route="/digital-twin",
            ),
            DemoScriptStep(
                minute=3,
                title="Emergency Simulation",
                narration="Trigger a road accident scenario and watch emergency, ICU, ambulance, and beds react.",
                focus_route="/emergency",
                trigger=DemoScenario.ROAD_ACCIDENT.value,
            ),
            DemoScriptStep(
                minute=4.5,
                title="AI Copilot",
                narration="Ask ICU occupancy, emergency summary, and executive report questions.",
                focus_route="/copilot",
            ),
            DemoScriptStep(
                minute=5.5,
                title="Analytics And Reports",
                narration="Show operational forecasts, department performance, and a generated executive report.",
                focus_route="/analytics",
            ),
            DemoScriptStep(
                minute=6.5,
                title="Final Summary",
                narration="Close on hospital health score, AI recommendations, and enterprise readiness.",
                focus_route="/reports",
            ),
        ]

    def _ensure_enabled(self, *, allow_paused: bool = False) -> None:
        allowed = {DemoState.RUNNING, DemoState.REPLAYING}
        if allow_paused:
            allowed.add(DemoState.PAUSED)
        if self._state not in allowed:
            raise BusinessRuleError("Demo mode is not running", details={"state": self._state.value})

    def _scenario_department(self, scenario: DemoScenario) -> str:
        if scenario in {DemoScenario.MASS_CASUALTY_EVENT, DemoScenario.ROAD_ACCIDENT, DemoScenario.CARDIAC_EMERGENCY}:
            return "Emergency"
        if scenario in {DemoScenario.ICU_OVERLOAD, DemoScenario.HOSPITAL_FULL}:
            return "ICU"
        if scenario is DemoScenario.MEDICINE_SHORTAGE:
            return "Pharmacy"
        return "Command Center"

    def _scenario_recommendation(self, scenario: DemoScenario) -> str:
        mapping = {
            DemoScenario.ROAD_ACCIDENT: "Dispatch two ambulances and reserve trauma OT.",
            DemoScenario.ICU_OVERLOAD: "Open step-down transfer review and reserve ventilators.",
            DemoScenario.MEDICINE_SHORTAGE: "Trigger emergency procurement and substitute formulary review.",
            DemoScenario.POWER_OUTAGE: "Switch critical departments to generator priority.",
        }
        return mapping.get(scenario, "Activate scenario playbook and increase command center monitoring.")


demo_engine = DemoEngine()
