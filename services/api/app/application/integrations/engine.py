"""Enterprise integration gateway with connector registry and reliability controls."""

import hashlib
import hmac
from collections import defaultdict, deque
from collections.abc import Awaitable, Callable
from datetime import UTC, datetime, timedelta

from app.application.integrations.schemas import (
    CircuitState,
    ConnectorDefinition,
    ConnectorHealth,
    ConnectorStatus,
    ConnectorType,
    IntegrationRequest,
    IntegrationResponse,
    WebhookEnvelope,
)
from app.domain.exceptions import BusinessRuleError, NotFoundError

ConnectorHandler = Callable[[IntegrationRequest], Awaitable[IntegrationResponse]]


class IdempotencyStore:
    def __init__(self) -> None:
        self._responses: dict[str, IntegrationResponse] = {}

    def get(self, key: str | None) -> IntegrationResponse | None:
        if key is None:
            return None
        return self._responses.get(key)

    def put(self, key: str | None, response: IntegrationResponse) -> None:
        if key is not None:
            self._responses[key] = response


class SlidingWindowRateLimiter:
    def __init__(self, limit: int = 120, window_seconds: int = 60) -> None:
        self._limit = limit
        self._window = timedelta(seconds=window_seconds)
        self._hits: dict[str, deque[datetime]] = defaultdict(deque)

    def check(self, key: str) -> None:
        now = datetime.now(UTC)
        hits = self._hits[key]
        while hits and now - hits[0] > self._window:
            hits.popleft()
        if len(hits) >= self._limit:
            raise BusinessRuleError("Integration rate limit exceeded", details={"key": key, "limit": self._limit})
        hits.append(now)


class CircuitBreaker:
    def __init__(self, threshold: int = 3) -> None:
        self._threshold = threshold
        self._failures: dict[str, int] = defaultdict(int)
        self._open: set[str] = set()

    def before_call(self, connector_id: str) -> None:
        if connector_id in self._open:
            raise BusinessRuleError("Connector circuit is open", details={"connector_id": connector_id})

    def record_success(self, connector_id: str) -> None:
        self._failures[connector_id] = 0
        self._open.discard(connector_id)

    def record_failure(self, connector_id: str) -> None:
        self._failures[connector_id] += 1
        if self._failures[connector_id] >= self._threshold:
            self._open.add(connector_id)

    def health(self, connector_id: str, status: ConnectorStatus) -> ConnectorHealth:
        state = CircuitState.OPEN if connector_id in self._open else CircuitState.CLOSED
        return ConnectorHealth(
            connector_id=connector_id,
            status=status,
            circuit_state=state,
            consecutive_failures=self._failures[connector_id],
        )


class IntegrationGateway:
    def __init__(self) -> None:
        self._connectors: dict[str, ConnectorDefinition] = {}
        self._handlers: dict[str, ConnectorHandler] = {}
        self._idempotency = IdempotencyStore()
        self._rate_limiter = SlidingWindowRateLimiter()
        self._circuit_breaker = CircuitBreaker()
        self._register_builtin_connectors()

    def register(self, definition: ConnectorDefinition, handler: ConnectorHandler) -> None:
        self._connectors[definition.id] = definition
        self._handlers[definition.id] = handler

    def list_connectors(self) -> list[ConnectorDefinition]:
        return sorted(self._connectors.values(), key=lambda connector: connector.id)

    def health(self) -> list[ConnectorHealth]:
        return [
            self._circuit_breaker.health(connector.id, connector.status)
            for connector in self.list_connectors()
        ]

    async def dispatch(self, request: IntegrationRequest) -> IntegrationResponse:
        cached = self._idempotency.get(request.idempotency_key)
        if cached:
            return cached
        connector = self._connectors.get(request.connector_id)
        if connector is None:
            raise NotFoundError("Connector is not registered", details={"connector_id": request.connector_id})
        if connector.status is ConnectorStatus.DISABLED:
            raise BusinessRuleError("Connector is disabled", details={"connector_id": request.connector_id})
        self._rate_limiter.check(request.connector_id)
        self._circuit_breaker.before_call(request.connector_id)
        try:
            response = await self._handlers[request.connector_id](request)
        except Exception:
            self._circuit_breaker.record_failure(request.connector_id)
            raise
        self._circuit_breaker.record_success(request.connector_id)
        self._idempotency.put(request.idempotency_key, response)
        return response

    def verify_webhook(self, envelope: WebhookEnvelope, *, secret: str) -> bool:
        if envelope.signature is None:
            return False
        payload = f"{envelope.source}.{envelope.event_type}.{envelope.timestamp.isoformat()}".encode()
        digest = hmac.new(secret.encode(), payload, hashlib.sha256).hexdigest()
        return hmac.compare_digest(digest, envelope.signature)

    async def accept_webhook(self, envelope: WebhookEnvelope) -> IntegrationResponse:
        return await self.dispatch(
            IntegrationRequest(
                connector_id="webhook.incoming",
                operation=envelope.event_type,
                payload={"source": envelope.source, **envelope.payload},
                idempotency_key=envelope.idempotency_key,
            )
        )

    def _register_builtin_connectors(self) -> None:
        for connector in (
            ConnectorDefinition(
                id="openai.responses",
                type=ConnectorType.OPENAI,
                name="OpenAI Responses API",
                version="2026-01",
                capabilities={
                    "streaming",
                    "structured_outputs",
                    "function_calling",
                    "vision",
                    "speech_to_text",
                    "text_to_speech",
                    "embeddings",
                },
            ),
            ConnectorDefinition(
                id="fhir.r4",
                type=ConnectorType.FHIR,
                name="FHIR R4 Gateway",
                version="4.0.1",
                capabilities={
                    "Patient",
                    "Practitioner",
                    "Encounter",
                    "Observation",
                    "MedicationRequest",
                    "DiagnosticReport",
                    "DocumentReference",
                },
            ),
            ConnectorDefinition(
                id="hl7.v2",
                type=ConnectorType.HL7,
                name="HL7 v2 Queue Processor",
                version="2.x",
                capabilities={"parse", "transform", "validate", "acknowledge", "retry"},
            ),
            ConnectorDefinition(
                id="webhook.incoming",
                type=ConnectorType.WEBHOOK,
                name="Incoming Webhook Engine",
                version="1.0.0",
                capabilities={"signature_verification", "replay_protection", "idempotency"},
            ),
            ConnectorDefinition(
                id="maps.routing",
                type=ConnectorType.MAPS,
                name="Maps Routing Provider",
                version="1.0.0",
                capabilities={"ambulance_tracking", "eta", "geocoding", "route_optimization"},
            ),
            ConnectorDefinition(
                id="payments.gateway",
                type=ConnectorType.PAYMENTS,
                name="Payment Gateway Adapter",
                version="1.0.0",
                capabilities={"invoice", "refund", "receipt", "webhook_processing"},
            ),
        ):
            self.register(connector, self._ack_handler)

    async def _ack_handler(self, request: IntegrationRequest) -> IntegrationResponse:
        return IntegrationResponse(
            connector_id=request.connector_id,
            operation=request.operation,
            accepted=True,
            status="accepted",
            payload={"queued": True, "payload_keys": sorted(request.payload.keys())},
        )


integration_gateway = IntegrationGateway()

