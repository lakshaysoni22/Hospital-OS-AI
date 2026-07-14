"""WebSocket gateway for realtime hospital operations."""

import json

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.infrastructure.events import event_bus

router = APIRouter(tags=["Realtime"])


async def _event_stream(websocket: WebSocket, topic: str) -> None:
    await websocket.accept()
    try:
        async for event in event_bus.subscribe(topic):
            await websocket.send_text(
                json.dumps(
                    {
                        "event_id": str(event.event_id),
                        "event_type": event.event_type,
                        "aggregate_id": str(event.aggregate_id),
                        "payload": event.payload,
                        "occurred_at": event.occurred_at.isoformat(),
                        "correlation_id": event.correlation_id,
                    }
                )
            )
    except WebSocketDisconnect:
        return


@router.websocket("/ws/dashboard")
async def dashboard_updates(websocket: WebSocket) -> None:
    await _event_stream(websocket, "*")


@router.websocket("/ws/patient-monitoring/{patient_id}")
async def patient_monitoring(websocket: WebSocket, patient_id: str) -> None:
    await _event_stream(websocket, f"patient.{patient_id}")


@router.websocket("/ws/emergency-alerts")
async def emergency_alerts(websocket: WebSocket) -> None:
    await _event_stream(websocket, "emergency")


@router.websocket("/ws/bed-updates")
async def bed_updates(websocket: WebSocket) -> None:
    await _event_stream(websocket, "beds")


@router.websocket("/ws/doctor-availability")
async def doctor_availability(websocket: WebSocket) -> None:
    await _event_stream(websocket, "doctors")


@router.websocket("/ws/notifications")
async def notification_updates(websocket: WebSocket) -> None:
    await _event_stream(websocket, "notifications")
