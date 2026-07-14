"""Global search APIs."""

from fastapi import APIRouter, Depends, Query

from app.application.module_registry import MODULE_BY_RESOURCE
from app.application.schemas import ApiEnvelope, SearchResult, UserRead
from app.application.services import SearchService
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, get_search_service, require_permissions

router = APIRouter(prefix="/search", tags=["Search"])


@router.get("", response_model=ApiEnvelope[list[SearchResult]])
async def global_search(
    q: str = Query(min_length=2, max_length=120),
    resources: list[str] | None = Query(default=None),
    limit: int = Query(default=20, ge=1, le=100),
    service: SearchService = Depends(get_search_service),
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[list[SearchResult]]:
    selected = tuple(resources or MODULE_BY_RESOURCE.keys())
    return ApiEnvelope(data=await service.search(q, selected, limit), correlation_id=correlation_id)
