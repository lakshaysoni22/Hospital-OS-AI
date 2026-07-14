"""Real-time Digital Twin engine for hospital state, heatmaps, simulation, and replay."""

from datetime import UTC, datetime
from uuid import UUID

from app.application.digital_twin.schemas import (
    HeatmapCell,
    HeatmapKind,
    HeatmapResponse,
    SimulationRequest,
    SimulationResult,
    SimulationScenario,
    TwinAnalytics,
    TwinEvent,
    TwinNode,
    TwinNodeType,
    TwinRelationship,
    TwinSnapshot,
    TwinStatus,
    TwinTelemetry,
    TwinVector3,
)
from app.domain.exceptions import NotFoundError


class DigitalTwinEngine:
    def __init__(self) -> None:
        self._nodes: dict[UUID, TwinNode] = {}
        self._relationships: list[TwinRelationship] = []
        self._events: list[TwinEvent] = []
        self._telemetry: list[TwinTelemetry] = []
        self._seed_campus()

    def snapshot(self) -> TwinSnapshot:
        return TwinSnapshot(
            nodes=sorted(self._nodes.values(), key=lambda node: (node.type.value, node.name)),
            relationships=list(self._relationships),
            recent_events=self._events[-100:],
        )

    def analytics(self) -> TwinAnalytics:
        nodes = list(self._nodes.values())
        capacity = sum(node.capacity or 0 for node in nodes)
        occupied = sum(node.occupancy or 0 for node in nodes)
        critical = sum(1 for node in nodes if node.status is TwinStatus.CRITICAL)
        busy = sum(1 for node in nodes if node.status is TwinStatus.BUSY)
        occupancy_rate = occupied / capacity if capacity else 0
        health_score = max(0, min(100, round(100 - critical * 8 - busy * 2 - occupancy_rate * 12)))
        recommendations = ["Continue standard command-center monitoring"]
        if critical:
            recommendations = ["Open incident bridge for critical twin nodes", "Notify department owners"]
        elif occupancy_rate > 0.88:
            recommendations = ["Start discharge acceleration huddle", "Reserve surge beds"]
        return TwinAnalytics(
            hospital_health_score=health_score,
            occupancy_rate=round(occupancy_rate, 4),
            critical_nodes=critical,
            busy_nodes=busy,
            recommendations=recommendations,
        )

    def ingest_event(self, event: TwinEvent) -> TwinEvent:
        if event.node_id and event.node_id in self._nodes:
            node = self._nodes[event.node_id]
            node.status = event.severity
            node.metadata.update(event.payload)
            node.updated_at = datetime.now(UTC)
        self._events.append(event)
        return event

    def ingest_telemetry(self, telemetry: TwinTelemetry) -> TwinTelemetry:
        node = self._get_node(telemetry.node_id)
        node.metadata.setdefault("telemetry", {})[telemetry.metric] = {
            "value": telemetry.value,
            "unit": telemetry.unit,
            "recorded_at": telemetry.recorded_at.isoformat(),
        }
        node.updated_at = datetime.now(UTC)
        self._telemetry.append(telemetry)
        return telemetry

    def heatmap(self, kind: HeatmapKind) -> HeatmapResponse:
        cells: list[HeatmapCell] = []
        for node in self._nodes.values():
            if node.type not in {TwinNodeType.DEPARTMENT, TwinNodeType.ROOM, TwinNodeType.BED, TwinNodeType.DEVICE}:
                continue
            value = self._heatmap_value(node, kind)
            cells.append(
                HeatmapCell(
                    node_id=node.id,
                    label=node.name,
                    value=value,
                    status=self._status_from_value(value, node.status),
                    position=node.position,
                )
            )
        return HeatmapResponse(kind=kind, cells=sorted(cells, key=lambda cell: cell.value, reverse=True))

    def simulate(self, request: SimulationRequest) -> SimulationResult:
        events: list[TwinEvent] = []
        targets = self._scenario_targets(request.scenario)
        severity = TwinStatus.CRITICAL if request.intensity >= 4 else TwinStatus.BUSY
        for node in targets[: request.intensity + 1]:
            event = self.ingest_event(
                TwinEvent(
                    event_type=f"simulation.{request.scenario.value}",
                    node_id=node.id,
                    severity=severity,
                    payload={
                        "scenario": request.scenario.value,
                        "duration_minutes": request.duration_minutes,
                        "simulated": True,
                    },
                )
            )
            events.append(event)
        analytics = self.analytics()
        return SimulationResult(
            scenario=request.scenario,
            events=events,
            analytics=analytics,
            recommendations=[
                f"Run {request.scenario.value.replace('_', ' ')} playbook",
                "Replay timeline in command center",
                "Compare predicted and live capacity every 5 minutes",
            ],
        )

    def replay(self, *, limit: int = 100) -> list[TwinEvent]:
        return sorted(self._events[-limit:], key=lambda event: event.occurred_at)

    def _get_node(self, node_id: UUID) -> TwinNode:
        try:
            return self._nodes[node_id]
        except KeyError as exc:
            raise NotFoundError("Digital twin node was not found", details={"node_id": str(node_id)}) from exc

    def _add_node(self, node: TwinNode) -> TwinNode:
        self._nodes[node.id] = node
        return node

    def _link(self, source: TwinNode, target: TwinNode, relationship_type: str) -> None:
        self._relationships.append(
            TwinRelationship(source_id=source.id, target_id=target.id, relationship_type=relationship_type)
        )

    def _seed_campus(self) -> None:
        hospital = self._add_node(
            TwinNode(type=TwinNodeType.HOSPITAL, name="HospitalOS AI Medical Center", capacity=900, occupancy=612)
        )
        campus = self._add_node(TwinNode(type=TwinNodeType.CAMPUS, name="North Clinical Campus", parent_id=hospital.id))
        self._link(hospital, campus, "contains")
        departments = [
            ("Emergency", TwinStatus.BUSY, 120, 94, -2.7, 0, -0.8),
            ("ICU", TwinStatus.BUSY, 72, 66, 2.2, 0, 0.4),
            ("Operation Theatre", TwinStatus.HEALTHY, 18, 11, 0.4, 0, 1.8),
            ("OPD", TwinStatus.HEALTHY, 300, 226, 1.8, 0, -1.6),
            ("Laboratory", TwinStatus.HEALTHY, 80, 43, -1.8, 0, 1.6),
            ("Radiology", TwinStatus.IDLE, 42, 20, 3.3, 0, 1.8),
        ]
        for name, status, capacity, occupancy, x, y, z in departments:
            department = self._add_node(
                TwinNode(
                    type=TwinNodeType.DEPARTMENT,
                    name=name,
                    status=status,
                    parent_id=campus.id,
                    position=TwinVector3(x=x, y=y, z=z),
                    capacity=capacity,
                    occupancy=occupancy,
                    risk_score=occupancy / capacity,
                )
            )
            self._link(campus, department, "contains")
            for index in range(1, 4):
                room = self._add_node(
                    TwinNode(
                        type=TwinNodeType.ROOM,
                        name=f"{name} Room {index}",
                        status=status if index == 1 else TwinStatus.HEALTHY,
                        parent_id=department.id,
                        position=TwinVector3(x=x + index * 0.18, y=0.1, z=z + index * 0.12),
                        capacity=max(1, capacity // 8),
                        occupancy=max(0, occupancy // 10),
                    )
                )
                self._link(department, room, "contains")
        self.ingest_event(TwinEvent(event_type="twin.initialized", node_id=hospital.id, severity=TwinStatus.HEALTHY))

    def _heatmap_value(self, node: TwinNode, kind: HeatmapKind) -> float:
        if kind in {HeatmapKind.OCCUPANCY, HeatmapKind.PATIENT_DENSITY, HeatmapKind.BED_RISK}:
            return (node.occupancy or 0) / node.capacity if node.capacity else node.risk_score
        if kind is HeatmapKind.EMERGENCY:
            return 1.0 if "Emergency" in node.name else node.risk_score * 0.4
        if kind is HeatmapKind.DEVICE_UTILIZATION:
            return float(node.metadata.get("utilization", node.risk_score))
        return float(node.metadata.get("waiting_time_score", node.risk_score))

    def _status_from_value(self, value: float, fallback: TwinStatus) -> TwinStatus:
        if value >= 0.94:
            return TwinStatus.CRITICAL
        if value >= 0.8:
            return TwinStatus.BUSY
        if value >= 0.01:
            return TwinStatus.HEALTHY
        return fallback

    def _scenario_targets(self, scenario: SimulationScenario) -> list[TwinNode]:
        values = list(self._nodes.values())
        if scenario in {SimulationScenario.MASS_CASUALTY, SimulationScenario.AMBULANCE_DELAY}:
            return [node for node in values if "Emergency" in node.name]
        if scenario in {SimulationScenario.ICU_OVERLOAD, SimulationScenario.EQUIPMENT_FAILURE}:
            return [node for node in values if "ICU" in node.name or node.type is TwinNodeType.DEVICE]
        if scenario is SimulationScenario.MEDICINE_SHORTAGE:
            return [node for node in values if "Pharmacy" in node.name] or values[:3]
        return [node for node in values if node.type is TwinNodeType.DEPARTMENT]


digital_twin_engine = DigitalTwinEngine()

