"""Notification dispatch abstraction."""

from app.application.ports import NotificationBackend


class CompositeNotificationBackend:
    def __init__(self, backends: list[NotificationBackend] | None = None) -> None:
        self._backends = backends or []

    async def send(self, *, channel: str, recipient: str | None, subject: str, body: str) -> None:
        for backend in self._backends:
            await backend.send(channel=channel, recipient=recipient, subject=subject, body=body)
