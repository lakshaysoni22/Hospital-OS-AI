"""Voice AI provider abstraction."""

from typing import Protocol

from app.application.ai.schemas import VoiceRequest, VoiceResponse
from app.domain.exceptions import ExternalServiceError


class VoiceProvider(Protocol):
    name: str

    async def run(self, request: VoiceRequest) -> VoiceResponse: ...


class DisabledVoiceProvider:
    name = "disabled"

    async def run(self, request: VoiceRequest) -> VoiceResponse:
        raise ExternalServiceError(
            "No voice provider is configured",
            details={"operation": request.operation.value, "provider": self.name},
        )


class VoiceService:
    def __init__(self, provider: VoiceProvider | None = None) -> None:
        self._provider = provider or DisabledVoiceProvider()

    async def run(self, request: VoiceRequest) -> VoiceResponse:
        return await self._provider.run(request)


voice_service = VoiceService()

