"""HTTP middleware for correlation IDs, trace IDs, and structured access logs."""

import logging
from time import perf_counter
from uuid import uuid4

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response

from app.infrastructure.logging import correlation_id_var, trace_id_var

logger = logging.getLogger("hospitalos.api.access")


class CorrelationIdMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next) -> Response:  # type: ignore[no-untyped-def]
        correlation_id = request.headers.get("x-correlation-id") or str(uuid4())
        trace_id = request.headers.get("traceparent") or str(uuid4())
        request.state.correlation_id = correlation_id
        request.state.trace_id = trace_id
        token = correlation_id_var.set(correlation_id)
        trace_token = trace_id_var.set(trace_id)
        started = perf_counter()
        try:
            response = await call_next(request)
        finally:
            duration_ms = round((perf_counter() - started) * 1000, 2)
            logger.info(
                "request_completed",
                extra={
                    "method": request.method,
                    "path": request.url.path,
                    "duration_ms": duration_ms,
                },
            )
            correlation_id_var.reset(token)
            trace_id_var.reset(trace_token)
        response.headers["x-correlation-id"] = correlation_id
        response.headers["x-trace-id"] = trace_id
        return response
