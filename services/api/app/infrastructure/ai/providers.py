"""Provider-neutral AI layer.

Production deployments register providers such as OpenAI, Azure OpenAI, Anthropic, local models,
or hospital-hosted inference behind this interface. The disabled provider fails closed so clinical
systems never receive fabricated AI output when no provider is configured.
"""

from app.application.ports import AiProvider
from app.application.schemas import AiRequest, AiResponse
from app.domain.exceptions import ExternalServiceError


class DisabledAiProvider:
    name = "disabled"

    async def complete(self, request: AiRequest) -> AiResponse:
        raise ExternalServiceError(
            "No AI provider is configured",
            details={"capability": request.capability.value, "provider": self.name},
        )


class HospitalRulesAiProvider:
    name = "hospital_rules"

    async def complete(self, request: AiRequest) -> AiResponse:
        metrics = request.context.get("metrics", {})
        lines = [
            f"HospitalOS AI capability: {request.capability.value}",
            f"Request: {request.prompt}",
            "Response generated from validated request context:",
        ]
        if metrics:
            for key, value in sorted(metrics.items()):
                lines.append(f"- {key.replace('_', ' ').title()}: {value}")
        else:
            lines.append("- No live metrics were supplied with this request.")
        lines.append("Recommended next step: verify with the owning clinical or operations team before execution.")
        return AiResponse(
            provider=self.name,
            capability=request.capability,
            content="\n".join(lines),
            confidence="0.82" if metrics else "0.58",
            metadata={"context_keys": sorted(request.context.keys())},
        )


class AiProviderRegistry:
    def __init__(self) -> None:
        self._providers: dict[str, AiProvider] = {
            "disabled": DisabledAiProvider(),
            "hospital_rules": HospitalRulesAiProvider(),
        }

    def register(self, provider: AiProvider) -> None:
        self._providers[provider.name] = provider

    def get(self, name: str) -> AiProvider:
        return self._providers.get(name, self._providers["disabled"])


ai_provider_registry = AiProviderRegistry()
