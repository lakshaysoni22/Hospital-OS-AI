"""Event bus adapters."""

import asyncio
from collections import defaultdict
from collections.abc import AsyncIterator

from app.domain.events import DomainEvent


class InMemoryEventBus:
    def __init__(self) -> None:
        self._queues: dict[str, list[asyncio.Queue[DomainEvent]]] = defaultdict(list)

    async def publish(self, event: DomainEvent) -> None:
        topics = {event.event_type, event.event_type.split(".", maxsplit=1)[0], "*"}
        for topic in topics:
            for queue in self._queues.get(topic, []):
                await queue.put(event)

    async def subscribe(self, topic: str) -> AsyncIterator[DomainEvent]:
        queue: asyncio.Queue[DomainEvent] = asyncio.Queue(maxsize=500)
        self._queues[topic].append(queue)
        try:
            while True:
                yield await queue.get()
        finally:
            self._queues[topic].remove(queue)


event_bus = InMemoryEventBus()
