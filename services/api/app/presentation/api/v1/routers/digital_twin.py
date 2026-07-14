"""Digital Twin REST APIs."""

from uuid import UUID

from fastapi import APIRouter, Depends

from app.application.schemas import (
    ApiEnvelope,
    LiveUpdate,
    Page,
    PaginationParams,
    ResourceCreate,
    ResourceRead,
    TwinBedCreate,
    TwinBuildingCreate,
    TwinDeviceCreate,
    TwinFloorCreate,
    TwinRoomCreate,
    TwinSensorCreate,
    UserRead,
)
from app.application.services import DigitalTwinService, ResourceService
from app.domain.enums import Permission
from app.presentation.dependencies import (
    get_correlation_id,
    get_digital_twin_service,
    get_resource_service,
    require_permissions,
)

router = APIRouter(prefix="/digital-twin", tags=["Digital Twin"])


@router.get("/hospitals", response_model=ApiEnvelope[Page[ResourceRead]])
async def hospitals(
    params: PaginationParams = Depends(),
    service: ResourceService = Depends(get_resource_service),
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[Page[ResourceRead]]:
    return ApiEnvelope(data=await service.list("hospitals", params), correlation_id=correlation_id)


@router.post("/buildings", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_building(
    payload: TwinBuildingCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("buildings", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/floors", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_floor(
    payload: TwinFloorCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("floors", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/rooms", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_room(
    payload: TwinRoomCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("rooms", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/beds", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_bed(
    payload: TwinBedCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("beds", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/devices", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_device(
    payload: TwinDeviceCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("devices", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/sensors", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_sensor(
    payload: TwinSensorCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("sensors", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.patch("/live/{resource}/{entity_id}", response_model=ApiEnvelope[ResourceRead])
async def live_update(
    resource: str,
    entity_id: UUID,
    payload: LiveUpdate,
    service: DigitalTwinService = Depends(get_digital_twin_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.record_live_update(
        resource,
        entity_id,
        payload.payload | {"status": payload.event_type},
        actor_id=user.id,
        correlation_id=correlation_id,
    )
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/patient-locations", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_patient_location(
    payload: ResourceCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("patient_locations", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/equipment-status", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_equipment_status(
    payload: ResourceCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("equipment_statuses", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/room-status", response_model=ApiEnvelope[ResourceRead], status_code=201)
async def create_room_status(
    payload: ResourceCreate,
    service: ResourceService = Depends(get_resource_service),
    user: UserRead = Depends(require_permissions(Permission.MANAGE_DIGITAL_TWIN)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[ResourceRead]:
    data = await service.create("room_status_events", payload, actor_id=user.id, correlation_id=correlation_id)
    return ApiEnvelope(data=data, correlation_id=correlation_id)
