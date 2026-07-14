"""Celery application factory for RabbitMQ-backed background jobs."""

from celery import Celery

from app.infrastructure.config import get_settings

settings = get_settings()

celery_app = Celery(
    "hospitalos_api",
    broker=settings.rabbitmq_url,
    backend=str(settings.redis_url),
    include=["app.infrastructure.tasks.jobs"],
)

celery_app.conf.update(
    task_acks_late=True,
    task_reject_on_worker_lost=True,
    worker_prefetch_multiplier=1,
    timezone="UTC",
)
