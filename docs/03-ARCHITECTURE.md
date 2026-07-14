# HospitalOS AI

# 03 - Architecture

## Architecture Principles

HospitalOS AI follows an enterprise-first architecture.

### Core Principles

-   Backend Driven Business Logic
-   Shared Types
-   Shared Contracts
-   Shared SDK
-   Feature-Based Modules
-   Monorepo
-   API First
-   Event Driven
-   Scalable by Design

------------------------------------------------------------------------

# High-Level Architecture

``` text
                HospitalOS AI

        ┌───────────────────────────┐
        │     Next.js Web App       │
        └─────────────┬─────────────┘
                      │
          Shared SDK / Contracts
                      │
        ┌─────────────▼─────────────┐
        │       FastAPI Backend     │
        └─────────────┬─────────────┘
                      │
          Business Service Layer
                      │
        Repositories / Data Sources
```

------------------------------------------------------------------------

# Monorepo Structure

``` text
HospitalOS-AI/

apps/
  web/

services/
  api/

packages/
  ui/
  types/
  contracts/
  sdk/
  validation/
  hooks/
  utils/
  config/
```

------------------------------------------------------------------------

# Backend Driven Business Logic

Business rules **must never** live inside React components.

Flow:

``` text
UI
 ↓
SDK
 ↓
API
 ↓
Service Layer
 ↓
Repository
 ↓
Database (future)
```

------------------------------------------------------------------------

# Shared Packages

## packages/ui

Reusable design system components.

## packages/types

Shared TypeScript interfaces.

Examples: - Patient - Doctor - Dashboard - Bed - ICU - Emergency

## packages/contracts

Request and response contracts for every API.

## packages/sdk

Frontend API client.

Example:

``` ts
dashboardApi.getDashboard()
```

## packages/validation

Shared Zod schemas.

------------------------------------------------------------------------

# Backend Structure

``` text
services/api/

app/
core/
config/
routes/
controllers/
services/
repositories/
schemas/
middleware/
events/
websocket/
```

------------------------------------------------------------------------

# Feature Modules

-   Dashboard
-   Digital Twin
-   AI Copilot
-   Emergency
-   ICU
-   Bed Intelligence
-   Analytics
-   Reports

Each module owns: - Routes - Services - DTOs - Types - Components

------------------------------------------------------------------------

# State Management

Client State: - Zustand

Server State: - TanStack Query

Forms: - React Hook Form + Zod

------------------------------------------------------------------------

# Communication

REST APIs

Future: - WebSockets - Server Sent Events

------------------------------------------------------------------------

# Event Driven Design

Example:

Patient Admitted

↓

Emergency Event

↓

Bed Service

↓

Notification

↓

Dashboard Refresh

↓

AI Recommendation

------------------------------------------------------------------------

# Technology Stack

Frontend - Next.js 15 - React 19 - TypeScript - Tailwind CSS v4 -
shadcn/ui - Framer Motion

Backend - FastAPI - Python

Shared - pnpm - Turborepo

------------------------------------------------------------------------

# Coding Standards

-   Strict TypeScript
-   Reusable Components
-   SOLID Principles
-   No duplicated logic
-   Accessibility first
-   Responsive by default

------------------------------------------------------------------------

# Future Architecture

-   PostgreSQL
-   Redis
-   LangGraph
-   RAG
-   Docker
-   Kubernetes
-   GitHub Actions
-   OpenTelemetry

------------------------------------------------------------------------

# Definition of Done

-   Clean module boundaries
-   Shared contracts
-   Shared SDK
-   Backend owns business logic
-   UI consumes APIs only
-   Enterprise-ready folder structure
