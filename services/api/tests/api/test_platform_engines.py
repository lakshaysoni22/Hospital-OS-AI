from app.application.ai.agents import agent_orchestrator, agent_registry
from app.application.ai.predictions import prediction_engine
from app.application.ai.schemas import AgentRunRequest, AiAgentId, PredictionKind, PredictionRequest
from app.application.demo.engine import DemoEngine
from app.application.demo.schemas import DemoControlRequest, DemoScenario, DemoScenarioRequest, DemoState
from app.application.digital_twin.engine import DigitalTwinEngine
from app.application.digital_twin.schemas import HeatmapKind, SimulationRequest, SimulationScenario
from app.application.integrations.engine import IntegrationGateway
from app.application.integrations.schemas import IntegrationRequest
from app.application.workflows.engine import LocalWorkflowRepository, WorkflowEngine
from app.application.workflows.schemas import WorkflowAdvanceRequest, WorkflowStartRequest, WorkflowStatus, WorkflowType


async def test_ai_agent_registry_and_orchestration() -> None:
    assert len(agent_registry.list()) >= 16

    response = await agent_orchestrator.run(
        AgentRunRequest(
            agent_id=AiAgentId.CHIEF_HOSPITAL,
            objective="Summarize ICU occupancy and emergency queue",
            context={
                "metrics": {
                    "beds": {"capacity": 100, "occupied": 86},
                    "critical_alerts": 2,
                    "emergency_queue": 11,
                }
            },
        )
    )

    assert response.agent_id is AiAgentId.CHIEF_HOSPITAL
    assert response.tool_results
    assert "Chief Hospital Agent assessment" in response.answer


def test_prediction_engine_risk_levels() -> None:
    result = prediction_engine.forecast(
        PredictionRequest(
            kind=PredictionKind.ICU_OCCUPANCY,
            current_value=90,
            capacity=100,
            recent_values=[70, 72, 80, 88, 90],
        )
    )

    assert result.risk_level.value in {"medium", "high"}
    assert result.recommendations


async def test_workflow_engine_advances_state_machine() -> None:
    engine = WorkflowEngine(LocalWorkflowRepository())

    instance = await engine.start(WorkflowStartRequest(workflow_type=WorkflowType.OPD))
    advanced = await engine.advance(instance.id, WorkflowAdvanceRequest(event="complete_queue_management"))

    assert advanced.current_step == "doctor_assignment"
    assert advanced.status is WorkflowStatus.ACTIVE
    assert len(advanced.timeline) == 2


def test_digital_twin_engine_simulation_and_heatmap() -> None:
    engine = DigitalTwinEngine()

    heatmap = engine.heatmap(HeatmapKind.OCCUPANCY)
    result = engine.simulate(SimulationRequest(scenario=SimulationScenario.ICU_OVERLOAD, intensity=4))

    assert heatmap.cells
    assert result.events
    assert result.analytics.critical_nodes >= 1


async def test_integration_gateway_idempotency() -> None:
    gateway = IntegrationGateway()
    request = IntegrationRequest(
        connector_id="webhook.incoming",
        operation="patient.updated",
        payload={"patient_id": "P-100"},
        idempotency_key="patient.updated.P-100.1",
    )

    first = await gateway.dispatch(request)
    second = await gateway.dispatch(request)

    assert first.id == second.id
    assert first.accepted


def test_demo_engine_scenario_generation() -> None:
    engine = DemoEngine()

    status = engine.enable(DemoControlRequest(seed=99))
    events = engine.scenario(DemoScenarioRequest(scenario=DemoScenario.ROAD_ACCIDENT, intensity=3))

    assert status.state is DemoState.RUNNING
    assert len(events) == 9
    assert engine.status().active_scenario is DemoScenario.ROAD_ACCIDENT
