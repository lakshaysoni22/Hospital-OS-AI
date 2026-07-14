"""Generated CRUD endpoints for hospital modules."""

from uuid import UUID

from fastapi import APIRouter, Depends, status

from app.application.module_registry import MODULES, ModuleDefinition
from app.application.schemas import (
    ApiEnvelope,
    Page,
    PaginationParams,
    ResourceCreate,
    ResourceRead,
    ResourceUpdate,
    UserRead,
)
from app.application.services import ResourceService
from app.presentation.dependencies import get_correlation_id, get_resource_service, require_permissions

router = APIRouter(tags=["Hospital Modules"])


def _register_module(module: ModuleDefinition) -> None:
    resource = module.resource
    prefix = f"/{module.path}"

    async def list_items(
        params: PaginationParams = Depends(),
        service: ResourceService = Depends(get_resource_service),
        _user: UserRead = Depends(require_permissions(*module.permissions)),
        correlation_id: str | None = Depends(get_correlation_id),
    ) -> ApiEnvelope[Page[ResourceRead]]:
        return ApiEnvelope(data=await service.list(resource, params), correlation_id=correlation_id)

    async def get_item(
        entity_id: UUID,
        service: ResourceService = Depends(get_resource_service),
        _user: UserRead = Depends(require_permissions(*module.permissions)),
        correlation_id: str | None = Depends(get_correlation_id),
    ) -> ApiEnvelope[ResourceRead]:
        return ApiEnvelope(data=await service.get(resource, entity_id), correlation_id=correlation_id)

    async def create_item(
        payload: ResourceCreate,
        service: ResourceService = Depends(get_resource_service),
        user: UserRead = Depends(require_permissions(*module.permissions)),
        correlation_id: str | None = Depends(get_correlation_id),
    ) -> ApiEnvelope[ResourceRead]:
        data = await service.create(resource, payload, actor_id=user.id, correlation_id=correlation_id)
        return ApiEnvelope(data=data, correlation_id=correlation_id)

    async def update_item(
        entity_id: UUID,
        payload: ResourceUpdate,
        service: ResourceService = Depends(get_resource_service),
        user: UserRead = Depends(require_permissions(*module.permissions)),
        correlation_id: str | None = Depends(get_correlation_id),
    ) -> ApiEnvelope[ResourceRead]:
        data = await service.update(resource, entity_id, payload, actor_id=user.id, correlation_id=correlation_id)
        return ApiEnvelope(data=data, correlation_id=correlation_id)

    async def delete_item(
        entity_id: UUID,
        service: ResourceService = Depends(get_resource_service),
        user: UserRead = Depends(require_permissions(*module.permissions)),
        correlation_id: str | None = Depends(get_correlation_id),
    ) -> ApiEnvelope[dict[str, str]]:
        await service.delete(resource, entity_id, actor_id=user.id, correlation_id=correlation_id)
        return ApiEnvelope(data={"status": "deleted"}, correlation_id=correlation_id)

    router.add_api_route(
        prefix,
        list_items,
        methods=["GET"],
        name=f"List {module.title}",
        response_model=ApiEnvelope[Page[ResourceRead]],
    )
    router.add_api_route(
        f"{prefix}/{{entity_id}}",
        get_item,
        methods=["GET"],
        name=f"Get {module.title}",
        response_model=ApiEnvelope[ResourceRead],
    )
    router.add_api_route(
        prefix,
        create_item,
        methods=["POST"],
        name=f"Create {module.title}",
        status_code=status.HTTP_201_CREATED,
        response_model=ApiEnvelope[ResourceRead],
    )
    router.add_api_route(
        f"{prefix}/{{entity_id}}",
        update_item,
        methods=["PATCH"],
        name=f"Update {module.title}",
        response_model=ApiEnvelope[ResourceRead],
    )
    router.add_api_route(
        f"{prefix}/{{entity_id}}",
        delete_item,
        methods=["DELETE"],
        name=f"Delete {module.title}",
        response_model=ApiEnvelope[dict[str, str]],
    )


for registered_module in MODULES:
    _register_module(registered_module)
