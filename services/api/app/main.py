from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, ORJSONResponse

from app.infrastructure.config import get_settings
from app.infrastructure.logging import configure_logging
from app.presentation.api.v1.router import api_v1_router
from app.presentation.exception_handlers import register_exception_handlers
from app.presentation.middleware import CorrelationIdMiddleware

try:
    import orjson  # noqa: F401
except ModuleNotFoundError:
    DefaultResponse = JSONResponse
else:
    DefaultResponse = ORJSONResponse


def create_app() -> FastAPI:
    settings = get_settings()
    configure_logging()

    app = FastAPI(
        title="HospitalOS AI API",
        description=(
            "Backend-owned business logic service for HospitalOS AI: authentication, "
            "hospital operations, digital twin, realtime events, AI orchestration seams, "
            "reports, analytics, files, notifications, and auditability."
        ),
        version="1.0.0",
        default_response_class=DefaultResponse,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        contact={"name": "HospitalOS AI Platform Engineering"},
        license_info={"name": "Proprietary"},
    )

    app.add_middleware(CorrelationIdMiddleware)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    register_exception_handlers(app)
    app.include_router(api_v1_router, prefix=settings.api_v1_prefix)
    return app


app = create_app()
