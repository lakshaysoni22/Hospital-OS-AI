"""Model provider abstractions and a safe local operational provider."""

from collections.abc import AsyncIterator
from decimal import Decimal
from typing import Protocol

from app.application.ai.safety import ai_safety_service
from app.application.ai.schemas import (
    AiProviderKind,
    AiRunRequest,
    AiRunResponse,
    AiStreamEvent,
    AiStreamEventType,
    AiUsage,
)
from app.domain.exceptions import ExternalServiceError


class ModelProvider(Protocol):
    name: str
    kind: AiProviderKind

    async def complete(self, request: AiRunRequest) -> AiRunResponse: ...

    async def stream(self, request: AiRunRequest) -> AsyncIterator[AiStreamEvent]: ...


class DisabledModelProvider:
    name = "disabled"
    kind = AiProviderKind.HOSPITAL_RULES

    async def complete(self, request: AiRunRequest) -> AiRunResponse:
        raise ExternalServiceError("No model provider is configured", details={"capability": request.capability.value})

    async def stream(self, request: AiRunRequest) -> AsyncIterator[AiStreamEvent]:
        response = await self.complete(request)
        yield AiStreamEvent(type=AiStreamEventType.COMPLETED, run_id=response.id, content=response.content)


class HospitalRulesProvider:
    name = "hospital_rules"
    kind = AiProviderKind.HOSPITAL_RULES

    async def complete(self, request: AiRunRequest) -> AiRunResponse:
        safety = ai_safety_service.assess_input(request.prompt)
        if safety.blocked:
            return AiRunResponse(
                provider=self.name,
                model="hospital-rules-v1",
                capability=request.capability,
                content=(
                    "I cannot proceed with this request because it conflicts with HospitalOS safety controls. "
                    f"Reasons: {', '.join(safety.reasons)}."
                ),
                risk_level=safety.risk_level,
                confidence=Decimal("1"),
            )
        metrics = request.context.get("metrics", {})
        lines = [
            f"Capability: {request.capability.value}",
            f"Question: {ai_safety_service.redact_sensitive_text(request.prompt)}",
            "Answer: Based on the validated operational context available to this AI run:",
        ]
        if metrics:
            for key, value in sorted(metrics.items()):
                lines.append(f"- {key.replace('_', ' ').title()}: {value}")
        else:
            lines.append("- No live metric payload was supplied; connect dashboard context for numeric conclusions.")
        if request.context.get("recommendations"):
            lines.append("Recommended actions:")
            lines.extend(f"- {item}" for item in request.context["recommendations"][:5])
        else:
            lines.append(
                "Recommended action: keep monitoring and request department-specific context before escalation."
            )
        token_estimate = max(1, len(request.prompt.split()) + len(str(metrics).split()))
        return AiRunResponse(
            provider=self.name,
            model="hospital-rules-v1",
            capability=request.capability,
            content="\n".join(lines),
            risk_level=safety.risk_level,
            confidence=Decimal("0.82") if metrics else Decimal("0.58"),
            usage=AiUsage(input_tokens=token_estimate, output_tokens=len(lines) * 8),
            metadata={"context_keys": sorted(request.context.keys())},
        )

    async def stream(self, request: AiRunRequest) -> AsyncIterator[AiStreamEvent]:
        response = await self.complete(request)
        yield AiStreamEvent(type=AiStreamEventType.STARTED, run_id=response.id)
        for line in response.content.splitlines():
            yield AiStreamEvent(type=AiStreamEventType.TOKEN, run_id=response.id, content=line)
        yield AiStreamEvent(type=AiStreamEventType.COMPLETED, run_id=response.id, data=response.model_dump(mode="json"))


class ModelProviderRegistry:
    def __init__(self) -> None:
        self._providers: dict[str, ModelProvider] = {
            "disabled": DisabledModelProvider(),
            "hospital_rules": HospitalRulesProvider(),
        }

    def register(self, provider: ModelProvider) -> None:
        self._providers[provider.name] = provider

    def get(self, name: str | None) -> ModelProvider:
        if name is None:
            return self._providers["hospital_rules"]
        return self._providers.get(name, self._providers["disabled"])

    def list(self) -> list[str]:
        return sorted(self._providers)


model_provider_registry = ModelProviderRegistry()
