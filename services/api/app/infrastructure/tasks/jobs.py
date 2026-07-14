"""Production background job entrypoints."""

from app.infrastructure.tasks.celery_app import celery_app


@celery_app.task(name="hospitalos.notifications.dispatch")
def dispatch_notification(notification_id: str) -> dict[str, str]:
    return {"notification_id": notification_id, "status": "queued_for_dispatch"}


@celery_app.task(name="hospitalos.reports.generate")
def generate_report(report_id: str) -> dict[str, str]:
    return {"report_id": report_id, "status": "queued_for_generation"}


@celery_app.task(name="hospitalos.analytics.refresh")
def refresh_analytics_snapshot(snapshot_type: str) -> dict[str, str]:
    return {"snapshot_type": snapshot_type, "status": "queued_for_refresh"}
