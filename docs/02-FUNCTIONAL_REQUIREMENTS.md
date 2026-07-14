# HospitalOS AI

# 02 - Functional Requirements

## Overview

This document defines the functional scope of the HospitalOS AI MVP for
the hackathon.

------------------------------------------------------------------------

# Epic 1 --- Executive Command Center

## Goal

Provide a single operational dashboard for hospital leadership.

### Widgets

-   Live Occupancy
-   ICU Capacity
-   Emergency Queue
-   Doctor Availability
-   Staff Availability
-   Revenue Snapshot
-   AI Health Score
-   Active Ambulances
-   Critical Alerts
-   Recent Activity Feed

### Acceptance Criteria

-   Dashboard loads in under 2 seconds (mock data).
-   All widgets update from a shared data source.
-   Responsive for desktop and tablet.

------------------------------------------------------------------------

# Epic 2 --- AI Digital Twin (Core USP)

## Goal

Create an interactive visualization of the hospital.

### Features

-   Building overview
-   Floor selector
-   Room selection
-   ICU visualization
-   Bed status
-   Ambulance markers

### Room Details Panel

-   Patient
-   Assigned Doctor
-   Live Vitals (mock)
-   Equipment
-   Risk Score
-   AI Recommendation

### Interactions

-   Hover highlights room.
-   Click opens details drawer.
-   Emergency rooms pulse in red.

### Acceptance Criteria

-   Smooth interaction (60 FPS target where possible).
-   Room state colors:
    -   Green: Available
    -   Yellow: Occupied
    -   Red: Critical

------------------------------------------------------------------------

# Epic 3 --- AI Copilot

## Features

-   Natural language prompt input
-   Suggested prompts
-   Streaming response UI
-   Action cards

### Example Queries

-   Show ICU occupancy.
-   Which patients are critical?
-   Predict tomorrow's emergency load.
-   Generate executive report.

------------------------------------------------------------------------

# Epic 4 --- Emergency Command Center

Features: - Incoming ambulance list - ETA - Triage priority - Doctor
assignment - Bed assignment - Emergency timeline

------------------------------------------------------------------------

# Epic 5 --- Bed Intelligence

Features: - Occupancy - Cleaning status - Isolation beds - AI allocation
suggestion - Predicted availability

------------------------------------------------------------------------

# Epic 6 --- Predictive Intelligence

Cards: - ICU Overload - Medicine Shortage - Staff Shortage - Bed
Demand - Equipment Maintenance Risk

Each prediction includes: - Confidence - Reason - Recommendation

------------------------------------------------------------------------

# Epic 7 --- AI Reports

Generate: - Executive Summary - Shift Report - Daily Hospital Report -
Department Summary

------------------------------------------------------------------------

# Global UI Requirements

-   Dark & Light Mode
-   Responsive
-   Accessible
-   Keyboard navigation
-   Skeleton loading
-   Empty states
-   Error states
-   Toast notifications
-   Glassmorphism design language

------------------------------------------------------------------------

# MVP Scope

Included: - Landing Page - Interactive Hero - Executive Dashboard -
Digital Twin - AI Copilot - Emergency Dashboard - Predictive Cards - AI
Reports

Deferred: - Billing - Insurance - HL7/FHIR - PACS - Real EMR
Integration - Kubernetes - Production Authentication

------------------------------------------------------------------------

# Definition of Done

-   Clean monorepo
-   Shared UI package
-   Shared types
-   Backend-driven architecture
-   Consistent design system
-   End-to-end demo flow
