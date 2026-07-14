# 04 - Repository Foundation Architecture

This document records the approved repository foundation updates.

## Scope

Generated in this foundation step:

- Turborepo workspace configuration.
- pnpm workspace configuration.
- Strict TypeScript base configuration.
- ESLint and Prettier tooling.
- Next.js web app shell without screens.
- FastAPI API service shell without API routes.
- AI Orchestrator service shell prepared for future LangGraph, MCP, and RAG.
- Shared package shells.
- Event Bus foundation.
- Digital Twin architecture placeholders.

Not generated:

- Hospital business modules.
- UI screens.
- Backend API routes.
- Agent workflows.
- Product data models such as patient, bed, doctor, ambulance, or ICU entities.

## Shared Packages

- `@hospitalos/assets`: shared asset registry and future brand/media assets.
- `@hospitalos/config`: shared lint, format, and TypeScript configuration references.
- `@hospitalos/constants`: product and platform constants.
- `@hospitalos/contracts`: API envelope and contract primitives.
- `@hospitalos/design-system`: enterprise design tokens and theme variables.
- `@hospitalos/env`: typed environment schemas.
- `@hospitalos/event-bus`: generic event bus interface and local in-memory adapter.
- `@hospitalos/hooks`: shared frontend hook utilities.
- `@hospitalos/sdk`: typed API client foundation.
- `@hospitalos/types`: platform primitive types.
- `@hospitalos/ui`: render-only UI package shell.
- `@hospitalos/utils`: pure utilities with no hospital business rules.
- `@hospitalos/validation`: shared Zod primitives.

## Backend-Driven Logic Guardrail

HospitalOS AI must keep business decisions in backend services.

Frontend packages can render:

- API state.
- SDK responses.
- UI-only selection state.
- Loading, empty, and error states.

Frontend packages must not compute:

- Risk scores.
- Triage priority.
- Bed assignment.
- Occupancy meaning.
- AI recommendations.
- Prediction confidence.
- Operational health scoring.

## Event Bus Architecture

The initial Event Bus package defines a generic event envelope and bus interface. Future backend and AI services should publish and subscribe through adapters that can later be backed by Redis Streams, Kafka, NATS, or another production broker.

## AI Orchestrator Preparation

The `services/ai-orchestrator` boundary is prepared for:

- LangGraph workflow graphs.
- MCP tool and server adapters.
- RAG retrieval and knowledge access.
- Agent safety boundaries.
- Event-driven coordination with backend services.

No agent behavior is implemented yet.

## Digital Twin Split

Digital Twin has separate frontend, backend, and AI orchestration placeholders because it is the product's core USP.

- Frontend: render-only twin scene, local UI state, and SDK-backed queries.
- Backend: authoritative Digital Twin state interpretation and recommendations.
- AI Orchestrator: future graph, retrieval, and agent tooling around Digital Twin intelligence.

