"""Global exception handlers."""

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import ORJSONResponse
from starlette import status

from app.application.schemas import ErrorEnvelope
from app.domain.exceptions import HospitalOSError


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(HospitalOSError)
    async def hospitalos_error_handler(request: Request, exc: HospitalOSError) -> ORJSONResponse:
        return ORJSONResponse(
            status_code=exc.status_code,
            content=ErrorEnvelope(
                error_code=exc.error_code,
                message=exc.message,
                details=exc.details,
                correlation_id=getattr(request.state, "correlation_id", None),
            ).model_dump(),
        )

    @app.exception_handler(RequestValidationError)
    async def validation_error_handler(request: Request, exc: RequestValidationError) -> ORJSONResponse:
        return ORJSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content=ErrorEnvelope(
                error_code="validation_error",
                message="Request validation failed",
                details={"errors": exc.errors()},
                correlation_id=getattr(request.state, "correlation_id", None),
            ).model_dump(),
        )
