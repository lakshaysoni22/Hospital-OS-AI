"""API v1 router composition."""

from fastapi import APIRouter

from app.presentation.api.v1.routers import (
    ai,
    ai_core,
    auth,
    demo,
    digital_twin,
    files,
    health,
    integrations,
    notifications,
    realtime,
    reports,
    resources,
    search,
    twin_engine,
    workflows,
)

api_v1_router = APIRouter()
api_v1_router.include_router(health.router)
api_v1_router.include_router(auth.router)
api_v1_router.include_router(resources.router)
api_v1_router.include_router(digital_twin.router)
api_v1_router.include_router(ai.router)
api_v1_router.include_router(ai_core.router)
api_v1_router.include_router(workflows.router)
api_v1_router.include_router(twin_engine.router)
api_v1_router.include_router(integrations.router)
api_v1_router.include_router(demo.router)
api_v1_router.include_router(reports.router)
api_v1_router.include_router(notifications.router)
api_v1_router.include_router(files.router)
api_v1_router.include_router(search.router)
api_v1_router.include_router(realtime.router)
