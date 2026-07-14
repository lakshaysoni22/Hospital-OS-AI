"""Agent tool-calling framework."""

from collections.abc import Awaitable, Callable
from time import perf_counter
from typing import Any
from uuid import uuid4

from pydantic import BaseModel, Field

from app.application.ai.schemas import AiToolCall, AiToolResult
from app.domain.exceptions import BusinessRuleError

ToolHandler = Callable[[dict[str, Any], dict[str, Any]], Awaitable[dict[str, Any]]]


class ToolDefinition(BaseModel):
    name: str
    description: str
    required_permissions: set[str] = Field(default_factory=set)
    input_schema: dict[str, Any] = Field(default_factory=dict)


class ToolRegistry:
    def __init__(self) -> None:
        self._definitions: dict[str, ToolDefinition] = {}
        self._handlers: dict[str, ToolHandler] = {}

    def register(self, definition: ToolDefinition, handler: ToolHandler) -> None:
        self._definitions[definition.name] = definition
        self._handlers[definition.name] = handler

    def list(self) -> list[ToolDefinition]:
        return sorted(self._definitions.values(), key=lambda item: item.name)

    def get(self, name: str) -> ToolDefinition:
        try:
            return self._definitions[name]
        except KeyError as exc:
            raise BusinessRuleError("AI tool is not registered", details={"tool": name}) from exc

    async def execute(self, call: AiToolCall, context: dict[str, Any]) -> AiToolResult:
        self.get(call.tool_name)
        started = perf_counter()
        output = await self._handlers[call.tool_name](call.arguments, context)
        return AiToolResult(
            call_id=call.id,
            tool_name=call.tool_name,
            output=output,
            latency_ms=int((perf_counter() - started) * 1000),
        )


async def context_search_tool(arguments: dict[str, Any], context: dict[str, Any]) -> dict[str, Any]:
    resource = str(arguments.get("resource", "hospital"))
    query = str(arguments.get("query", "")).lower()
    records = context.get(resource, [])
    if isinstance(records, dict):
        records = [records]
    if not isinstance(records, list):
        return {"resource": resource, "matches": []}
    matches = []
    for record in records:
        text = str(record).lower()
        if not query or query in text:
            matches.append(record)
    return {"resource": resource, "matches": matches[:25]}


async def analytics_engine_tool(arguments: dict[str, Any], context: dict[str, Any]) -> dict[str, Any]:
    metrics = context.get("metrics", {})
    beds = metrics.get("beds", {})
    capacity = float(beds.get("capacity", 0) or 0)
    occupied = float(beds.get("occupied", 0) or 0)
    occupancy = occupied / capacity if capacity else 0
    return {
        "occupancy_rate": round(occupancy, 4),
        "critical_alerts": metrics.get("critical_alerts", 0),
        "emergency_queue": metrics.get("emergency_queue", 0),
        "source": "request_context",
    }


async def report_generator_tool(arguments: dict[str, Any], context: dict[str, Any]) -> dict[str, Any]:
    report_type = str(arguments.get("report_type", "operational"))
    metrics = context.get("metrics", {})
    sections = [
        f"Report type: {report_type}",
        f"Hospital health score: {metrics.get('health_score', 'not provided')}",
        f"Emergency queue: {metrics.get('emergency_queue', 'not provided')}",
        f"ICU occupancy: {metrics.get('icu_occupancy', 'not provided')}",
    ]
    return {"report_type": report_type, "summary": "\n".join(sections)}


tool_registry = ToolRegistry()
for definition, handler in (
    (
        ToolDefinition(
            name="database_search",
            description="Search request-scoped hospital resources until persistent search is injected.",
            input_schema={"resource": "string", "query": "string"},
        ),
        context_search_tool,
    ),
    (
        ToolDefinition(name="analytics_engine", description="Compute operational KPIs from validated context."),
        analytics_engine_tool,
    ),
    (
        ToolDefinition(name="report_generator", description="Generate audit-safe operational report text."),
        report_generator_tool,
    ),
):
    tool_registry.register(definition, handler)


def make_tool_call(tool_name: str, arguments: dict[str, Any] | None = None) -> AiToolCall:
    return AiToolCall(id=uuid4(), tool_name=tool_name, arguments=arguments or {})
