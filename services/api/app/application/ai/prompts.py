"""Prompt registry with versioned hospital-safe templates."""

from string import Template

from app.application.ai.schemas import PromptTemplate
from app.domain.exceptions import BusinessRuleError


class PromptRegistry:
    def __init__(self) -> None:
        self._templates: dict[str, PromptTemplate] = {}

    def register(self, template: PromptTemplate) -> None:
        self._templates[template.key] = template

    def get(self, key: str) -> PromptTemplate:
        try:
            return self._templates[key]
        except KeyError as exc:
            raise BusinessRuleError("Prompt template is not registered", details={"key": key}) from exc

    def render(self, key: str, variables: dict[str, str]) -> str:
        template = self.get(key)
        missing = template.required_variables.difference(variables)
        if missing:
            raise BusinessRuleError("Prompt variables are missing", details={"missing": sorted(missing)})
        return Template(template.template).safe_substitute(variables)

    def list(self) -> list[PromptTemplate]:
        return sorted(self._templates.values(), key=lambda item: item.key)


prompt_registry = PromptRegistry()

for prompt in (
    PromptTemplate(
        key="chief_hospital.system",
        version="1.0.0",
        description="Hospital-wide executive operating agent.",
        template=(
            "You are HospitalOS Chief Hospital Agent. Use only validated operational context, "
            "cite the relevant system surfaces, explain uncertainty, and route clinical decisions "
            "to licensed staff. Objective: $objective"
        ),
        required_variables={"objective"},
        safety_tags={"clinical_escalation", "operational"},
    ),
    PromptTemplate(
        key="department.operations",
        version="1.0.0",
        description="Department operations analysis.",
        template=(
            "Analyze department state for $department. Focus on throughput, occupancy, staffing, "
            "alerts, and next safe operational actions. Objective: $objective"
        ),
        required_variables={"department", "objective"},
        safety_tags={"operational"},
    ),
    PromptTemplate(
        key="report.executive",
        version="1.0.0",
        description="Executive report generation.",
        template=(
            "Generate an executive hospital report with KPIs, risks, actions, and audit-safe wording. "
            "Reporting window: $window. Objective: $objective"
        ),
        required_variables={"window", "objective"},
        safety_tags={"reporting"},
    ),
):
    prompt_registry.register(prompt)
