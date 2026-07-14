"""Multi-agent orchestration for HospitalOS AI."""

from app.application.ai.prompts import prompt_registry
from app.application.ai.safety import ai_safety_service
from app.application.ai.schemas import AgentDefinition, AgentRunRequest, AgentRunResponse, AiAgentId, AiRiskLevel
from app.application.ai.tools import make_tool_call, tool_registry
from app.domain.exceptions import BusinessRuleError

AGENT_DEFINITIONS: tuple[AgentDefinition, ...] = (
    AgentDefinition(
        id=AiAgentId.CHIEF_HOSPITAL,
        name="Chief Hospital Agent",
        mission="Coordinate enterprise hospital operations and executive recommendations.",
        prompt_key="chief_hospital.system",
        tools=["analytics_engine", "database_search", "report_generator"],
        can_delegate_to=[AiAgentId.EMERGENCY, AiAgentId.ICU, AiAgentId.BED_MANAGEMENT, AiAgentId.ANALYTICS],
        escalation_policy="Escalate clinical or safety-critical actions to hospital command staff.",
    ),
    AgentDefinition(
        id=AiAgentId.EMERGENCY,
        name="Emergency Agent",
        mission="Manage triage, emergency queue, ambulance arrivals, and critical alerts.",
        prompt_key="department.operations",
        tools=["analytics_engine", "database_search", "report_generator"],
        can_delegate_to=[AiAgentId.ICU, AiAgentId.BED_MANAGEMENT, AiAgentId.NOTIFICATION],
        escalation_policy="Escalate red triage, mass casualty, and no-bed states immediately.",
    ),
    AgentDefinition(
        id=AiAgentId.ICU,
        name="ICU Agent",
        mission="Track ICU capacity, ventilators, staffing, transfers, and patient risk.",
        prompt_key="department.operations",
        tools=["analytics_engine", "database_search"],
        can_delegate_to=[AiAgentId.BED_MANAGEMENT, AiAgentId.NOTIFICATION],
        escalation_policy="Escalate capacity above 92 percent or critical device failures.",
    ),
    AgentDefinition(
        id=AiAgentId.BED_MANAGEMENT,
        name="Bed Management Agent",
        mission="Optimize admissions, discharges, transfers, cleaning, and reservations.",
        prompt_key="department.operations",
        tools=["analytics_engine", "database_search"],
        can_delegate_to=[AiAgentId.NOTIFICATION],
        escalation_policy="Escalate when no safe bed can be assigned within SLA.",
    ),
    AgentDefinition(
        id=AiAgentId.DOCTOR_SCHEDULING,
        name="Doctor Scheduling Agent",
        mission="Balance rosters, appointments, availability, referrals, and shift coverage.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate unsafe coverage gaps to administration.",
    ),
    AgentDefinition(
        id=AiAgentId.PATIENT_CARE,
        name="Patient Care Agent",
        mission="Support care tasks, summaries, handovers, and patient timeline review.",
        prompt_key="department.operations",
        tools=["database_search", "report_generator"],
        escalation_policy="Escalate clinical judgment to assigned doctor.",
    ),
    AgentDefinition(
        id=AiAgentId.PHARMACY,
        name="Pharmacy Agent",
        mission="Validate pharmacy workflow, stock risks, dispensing, and reorder alerts.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate stockout and interaction risks to pharmacist.",
    ),
    AgentDefinition(
        id=AiAgentId.LABORATORY,
        name="Laboratory Agent",
        mission="Track samples, quality checks, result publishing, and critical result alerts.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate critical results and overdue specimens.",
    ),
    AgentDefinition(
        id=AiAgentId.RADIOLOGY,
        name="Radiology Agent",
        mission="Track scan bookings, technician assignments, report status, and modality load.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate critical imaging findings and modality downtime.",
    ),
    AgentDefinition(
        id=AiAgentId.BILLING,
        name="Billing Agent",
        mission="Summarize invoices, claims, payments, denials, and revenue risk.",
        prompt_key="department.operations",
        tools=["database_search", "report_generator"],
        escalation_policy="Escalate high-value denial clusters to finance.",
    ),
    AgentDefinition(
        id=AiAgentId.INVENTORY,
        name="Inventory Agent",
        mission="Track medicines, consumables, equipment, expiries, suppliers, and purchase orders.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate critical stockouts and biomedical equipment failures.",
    ),
    AgentDefinition(
        id=AiAgentId.OPERATIONS,
        name="Operations Agent",
        mission="Coordinate throughput, facilities, queues, housekeeping, and command center actions.",
        prompt_key="department.operations",
        tools=["analytics_engine", "database_search"],
        escalation_policy="Escalate infrastructure and patient safety incidents.",
    ),
    AgentDefinition(
        id=AiAgentId.ANALYTICS,
        name="Analytics Agent",
        mission="Analyze KPIs, forecasts, efficiency, bottlenecks, and capacity risk.",
        prompt_key="department.operations",
        tools=["analytics_engine", "report_generator"],
        escalation_policy="Escalate statistically significant patient safety risk.",
    ),
    AgentDefinition(
        id=AiAgentId.EXECUTIVE_REPORTING,
        name="Executive Reporting Agent",
        mission="Generate board-ready executive summaries, daily reports, and incident briefs.",
        prompt_key="report.executive",
        tools=["report_generator", "analytics_engine"],
        escalation_policy="Escalate material operational risk to leadership.",
    ),
    AgentDefinition(
        id=AiAgentId.SECURITY_MONITORING,
        name="Security Monitoring Agent",
        mission="Monitor audit anomalies, suspicious access, and compliance events.",
        prompt_key="department.operations",
        tools=["database_search", "analytics_engine"],
        escalation_policy="Escalate unauthorized access and data exfiltration patterns.",
    ),
    AgentDefinition(
        id=AiAgentId.COMPLIANCE,
        name="Compliance Assistant",
        mission="Support policy, audit, consent, and regulatory workflow checks.",
        prompt_key="department.operations",
        tools=["database_search", "report_generator"],
        escalation_policy="Escalate policy deviations to compliance officer.",
    ),
    AgentDefinition(
        id=AiAgentId.NOTIFICATION,
        name="Notification Agent",
        mission="Coordinate in-app, SMS, email, and push notification intent.",
        prompt_key="department.operations",
        tools=["database_search"],
        escalation_policy="Escalate failed critical notifications to command center.",
    ),
)


class AgentRegistry:
    def __init__(self, definitions: tuple[AgentDefinition, ...]) -> None:
        self._definitions = {definition.id: definition for definition in definitions}

    def list(self) -> list[AgentDefinition]:
        return sorted(self._definitions.values(), key=lambda item: item.id.value)

    def get(self, agent_id: AiAgentId) -> AgentDefinition:
        try:
            return self._definitions[agent_id]
        except KeyError as exc:
            raise BusinessRuleError("AI agent is not registered", details={"agent_id": agent_id.value}) from exc


class AgentOrchestrator:
    def __init__(self, registry: AgentRegistry) -> None:
        self._registry = registry

    async def run(self, request: AgentRunRequest) -> AgentRunResponse:
        definition = self._registry.get(request.agent_id)
        safety = ai_safety_service.assess_input(request.objective)
        if safety.blocked:
            return AgentRunResponse(
                agent_id=request.agent_id,
                objective=request.objective,
                answer=f"Request blocked by AI safety controls: {', '.join(safety.reasons)}.",
                plan=["Stop execution", "Record audit event", "Ask an authorized human reviewer"],
                tool_results=[],
                risk_level=AiRiskLevel.BLOCKED,
            )
        prompt_key_variables = {
            "objective": request.objective,
            "department": definition.name,
            "window": str(request.context.get("window", "current shift")),
        }
        system_prompt = prompt_registry.render(definition.prompt_key, prompt_key_variables)
        tool_results = []
        plan = [
            "Validate request safety and permissions",
            "Read live operational context",
            "Compute operational risk",
            "Generate audit-safe recommendation",
        ]
        for tool_name in definition.tools:
            ai_safety_service.validate_tool_permission(tool_name, request.allowed_tools)
            arguments = {"resource": request.context.get("resource", "metrics"), "query": request.objective}
            if tool_name == "report_generator":
                arguments = {"report_type": request.context.get("report_type", "operational")}
            tool_results.append(await tool_registry.execute(make_tool_call(tool_name, arguments), request.context))
        delegated_to = [
            agent_id
            for agent_id in definition.can_delegate_to
            if agent_id.value.replace("_", " ") in request.objective.lower()
        ]
        answer = self._compose_answer(definition, system_prompt, tool_results)
        return AgentRunResponse(
            agent_id=request.agent_id,
            objective=request.objective,
            answer=answer,
            plan=plan,
            tool_results=tool_results,
            delegated_to=delegated_to,
            risk_level=safety.risk_level,
        )

    def _compose_answer(self, definition: AgentDefinition, system_prompt: str, tool_results: list) -> str:
        analytics = next((result.output for result in tool_results if result.tool_name == "analytics_engine"), {})
        lines = [
            f"{definition.name} assessment",
            definition.mission,
            f"Operating instruction: {system_prompt}",
        ]
        if analytics:
            lines.append(f"Occupancy rate: {analytics.get('occupancy_rate', 0):.0%}")
            lines.append(f"Critical alerts: {analytics.get('critical_alerts', 0)}")
            lines.append(f"Emergency queue: {analytics.get('emergency_queue', 0)}")
        lines.append(f"Escalation policy: {definition.escalation_policy}")
        return "\n".join(lines)


agent_registry = AgentRegistry(AGENT_DEFINITIONS)
agent_orchestrator = AgentOrchestrator(agent_registry)
