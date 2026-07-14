"""Application service layer."""

from collections.abc import Mapping
from datetime import UTC, datetime
from typing import Any
from uuid import UUID

from app.application.ports import AiProvider, EventBus, UnitOfWork
from app.application.schemas import (
    AiRequest,
    AiResponse,
    NotificationCreate,
    Page,
    PageMeta,
    PaginationParams,
    ReportRequest,
    ResourceCreate,
    ResourceRead,
    ResourceUpdate,
    SearchResult,
)
from app.domain.events import DomainEvent, DomainEvents


class ResourceService:
    def __init__(self, uow: UnitOfWork, event_bus: EventBus) -> None:
        self._uow = uow
        self._event_bus = event_bus

    async def list(self, resource: str, params: PaginationParams) -> Page[ResourceRead]:
        async with self._uow as uow:
            rows, total = await uow.repository(resource).list(
                limit=params.limit,
                offset=params.offset,
                sort=params.sort,
                order=params.order,
                q=params.q,
            )
            return Page(
                items=[ResourceRead.model_validate(row) for row in rows],
                meta=PageMeta(total=total, limit=params.limit, offset=params.offset),
            )

    async def get(self, resource: str, entity_id: UUID) -> ResourceRead:
        async with self._uow as uow:
            row = await uow.repository(resource).get(entity_id)
            return ResourceRead.model_validate(row)

    async def create(
        self,
        resource: str,
        payload: ResourceCreate,
        *,
        actor_id: UUID | None,
        correlation_id: str | None,
    ) -> ResourceRead:
        async with self._uow as uow:
            row = await uow.repository(resource).create(payload.model_dump())
            await uow.commit()

        await self._event_bus.publish(
            DomainEvent(
                event_type=f"{resource}.created",
                aggregate_id=row.id,
                actor_id=actor_id,
                payload={"resource": resource},
                correlation_id=correlation_id,
            )
        )
        return ResourceRead.model_validate(row)

    async def update(
        self,
        resource: str,
        entity_id: UUID,
        payload: ResourceUpdate,
        *,
        actor_id: UUID | None,
        correlation_id: str | None,
    ) -> ResourceRead:
        values = payload.model_dump(exclude_unset=True)
        async with self._uow as uow:
            row = await uow.repository(resource).update(entity_id, values)
            await uow.commit()

        await self._event_bus.publish(
            DomainEvent(
                event_type=f"{resource}.updated",
                aggregate_id=entity_id,
                actor_id=actor_id,
                payload={"changed_fields": list(values.keys())},
                correlation_id=correlation_id,
            )
        )
        return ResourceRead.model_validate(row)

    async def delete(
        self,
        resource: str,
        entity_id: UUID,
        *,
        actor_id: UUID | None,
        correlation_id: str | None,
    ) -> None:
        async with self._uow as uow:
            await uow.repository(resource).soft_delete(entity_id)
            await uow.commit()
        await self._event_bus.publish(
            DomainEvent(
                event_type=f"{resource}.deleted",
                aggregate_id=entity_id,
                actor_id=actor_id,
                correlation_id=correlation_id,
            )
        )


class SearchService:
    def __init__(self, uow: UnitOfWork) -> None:
        self._uow = uow

    async def search(self, query: str, resources: tuple[str, ...], limit: int) -> list[SearchResult]:
        results: list[SearchResult] = []
        async with self._uow as uow:
            for resource in resources:
                rows, _total = await uow.repository(resource).list(
                    limit=limit,
                    offset=0,
                    sort="updated_at",
                    order="desc",
                    q=query,
                )
                results.extend(
                    SearchResult(
                        resource=resource,
                        id=row.id,
                        title=row.name,
                        subtitle=row.code,
                        attributes=row.attributes,
                    )
                    for row in rows
                )
        return results[:limit]


class DigitalTwinService:
    def __init__(self, resource_service: ResourceService) -> None:
        self._resources = resource_service

    async def record_live_update(
        self,
        resource: str,
        entity_id: UUID,
        values: Mapping[str, Any],
        *,
        actor_id: UUID | None,
        correlation_id: str | None,
    ) -> ResourceRead:
        return await self._resources.update(
            resource,
            entity_id,
            ResourceUpdate(attributes=dict(values), status=str(values.get("status", "active"))),
            actor_id=actor_id,
            correlation_id=correlation_id,
        )


class AiApplicationService:
    def __init__(self, provider: AiProvider, event_bus: EventBus) -> None:
        self._provider = provider
        self._event_bus = event_bus

    async def run(self, request: AiRequest, *, actor_id: UUID | None, correlation_id: str | None) -> AiResponse:
        response = await self._provider.complete(request)
        await self._event_bus.publish(
            DomainEvent(
                event_type=DomainEvents.AI_INTERACTION_RECORDED,
                aggregate_id=request.patient_id or request.hospital_id or UUID(int=0),
                actor_id=actor_id,
                payload={"capability": request.capability, "provider": response.provider},
                correlation_id=correlation_id,
            )
        )
        return response


class ReportService:
    async def request_report(self, payload: ReportRequest) -> dict[str, Any]:
        requested_at = datetime.now(UTC)
        return {
            "report_type": payload.report_type,
            "status": "queued",
            "requested_at": requested_at.isoformat(),
            "filters": payload.filters,
        }


class NotificationService:
    def __init__(self, event_bus: EventBus) -> None:
        self._event_bus = event_bus

    async def queue(self, payload: NotificationCreate, *, correlation_id: str | None) -> dict[str, str]:
        await self._event_bus.publish(
            DomainEvent(
                event_type=DomainEvents.NOTIFICATION_QUEUED,
                aggregate_id=payload.recipient_id or UUID(int=0),
                payload=payload.model_dump(mode="json"),
                correlation_id=correlation_id,
            )
        )
        return {"status": "queued", "channel": payload.channel}
