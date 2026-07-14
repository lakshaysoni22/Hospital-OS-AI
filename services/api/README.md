# HospitalOS API Service

Production FastAPI backend for HospitalOS AI, the AI Digital Hospital Twin.

## Architecture

- Clean Architecture: `domain`, `application`, `infrastructure`, `presentation`.
- Async SQLAlchemy 2 with PostgreSQL, Alembic migrations, Redis, RabbitMQ/Celery workers.
- Repository pattern, service layer, Unit of Work, domain events, and provider-neutral AI layer.
- REST `/api/v1`, WebSocket gateway, OpenAPI/Swagger, structured logs, health/readiness/liveness, metrics.

## Local Development

```bash
uv sync --extra dev
cp .env.example .env
docker compose up postgres redis rabbitmq -d
alembic upgrade head
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Verification

```bash
python -m compileall app
python -m ruff check .
pytest
```

## Key Boundaries

- Frontend renders API state only.
- Backend owns business rules, risk, prioritization, allocation, audit, and AI-governed decisions.
- AI providers are registered behind `AiProvider`; no route hardcodes OpenAI or any vendor.

## Enterprise Platform Layers

- AI Core: `/api/v1/ai-core` exposes provider registry, streaming runs, prompt registry, tools, agents, predictions, and voice abstraction.
- Healthcare workflows: `/api/v1/workflows` exposes state-machine definitions and workflow instances with timeline and audit events.
- Digital Twin Engine: `/api/v1/twin-engine` exposes live snapshots, heatmaps, telemetry ingestion, simulations, analytics, and timeline replay.
- Integrations: `/api/v1/integrations` exposes connector registry, health, dispatch, incoming webhooks, idempotency, rate limiting, and circuit breaker state.
- Demo Mode: `/api/v1/demo` exposes enable, disable, reset, replay, scenarios, live timeline, and presentation script APIs.
