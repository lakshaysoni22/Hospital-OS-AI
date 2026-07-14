<div align="center">

# 🏥 HospitalOS AI

### *The AI Operating System for Modern Hospitals*

Transforming fragmented hospital operations into one intelligent, real-time, AI-powered command center.

<p align="center">
  <img src="./apps/web/public/images/hospitalos-ai-hero.png" alt="HospitalOS AI" width="100%" style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
</p>

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://hospital-os-ai-web-opal.vercel.app)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/lakshaysoni22/Hospital-OS-AI)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

Vercel Link https://hospital-os-ai-web-opal.vercel.app/dashboard

## 🚀 Vision

**HospitalOS AI** is not just another Hospital Management System (HMS) or Electronic Health Record (EHR) database. 

It is a next-generation **AI Operating System** designed to help healthcare systems **observe, predict, optimize, and automate** their complex operations. By creating a real-time **Digital Twin** and deploying intelligent AI agents, HospitalOS AI bridges the gap between clinical efficiency and operational logistics.

---

## ✨ Key Features

### 🧠 Executive Command Center
* **AI Health Score:** Live composite health metric computed across all departments.
* **Live Hospital KPIs:** Real-time throughput, wait times, and emergency load tracking.
* **Department Monitoring:** Active tracking of occupancy, staffing levels, and status.
* **Emergency Queue:** Smart triage recommendation and queue monitoring.
* **AI Recommendations:** Proactive insights to resolve bottlenecks before they occur.

### 🏢 AI Digital Twin
* **Interactive 3D Visualization:** Multi-story view of the hospital campus using React Three Fiber.
* **Smart Hover Insights:** Hover over departments to see current occupancy, status, and alert levels.
* **Live Network Analysis:** Visual representation of patient flow and inter-department routing.
* **Alert Highlighting:** Instant color coding of critical regions (e.g., ICU, Emergency Room).

### 🤖 AI Copilot
* **Natural Language Queries:** Chat with your hospital database.
  * *"Show me the current ICU occupancy."*
  * *"Which department is currently overloaded?"*
  * *"Predict tomorrow's emergency load based on recent trends."*
  * *"Generate today's executive operational report."*

### 📊 Operational Intelligence
* **Bed Intelligence:** Track and predict bed availability.
* **Patient Flow Analysis:** Identify routing delays.
* **Ambulance Tracking:** Real-time dispatch and arrival logs.

---

## 🏗 Architecture & Workspace

HospitalOS AI is built as a highly modular **Turborepo monorepo** with a clean separation of concerns:

```
HospitalOS-AI
├── apps/
│   └── web/                   # Next.js 15 Frontend Web App
├── services/
│   ├── api/                   # FastAPI core backend service
│   └── ai-orchestrator/       # Python-based AI agent system
└── packages/
    ├── ui/                    # Shared design components & UI primitives
    ├── sdk/                   # Shared client SDK for API communications
    ├── contracts/             # Shared API contract specifications
    ├── types/                 # Shared TypeScript interfaces & types
    ├── validation/            # Zod validation schemas
    ├── hooks/                 # Reusable React hooks
    ├── utils/                 # General helper utilities
    ├── design-system/         # Theme configurations and CSS tokens
    ├── constants/             # Shared static application constants
    └── config/                # Common linting and building configs
```

---

## ⚙ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| **3D Rendering** | Three.js, React Three Fiber (R3F), `@react-three/drei` |
| **Backend API** | FastAPI, Python 3.12+, Uvicorn |
| **Monorepo Tools**| Turborepo, pnpm workspaces |
| **Styling & UI** | Tailwind CSS v4, Radix Primitives, Lucide Icons |

---

## 🎯 Current Progress

- [x] **Repository Foundation:** Setup Turborepo monorepo with pnpm workspaces.
- [x] **Landing Page & Marketing Site:** Developed the public-facing application homepage.
- [x] **Premium Interactive Hero:** Developed beautiful animations and visual elements.
- [x] **AI Digital Twin (Visualizer):** Interactive 3D Canvas rendering the hospital buildings.
- [x] **Monorepo Compilation & Type Safety:** Clean builds across all shared packages.
- [/] **Executive Command Center:** Implementation of live metrics and real-time dashboard.
- [ ] **AI Copilot Integration:** Interactive chat dashboard for running operational queries.
- [ ] **FastAPI Backend Integration:** Connecting the frontend to live python-driven mock services.

---

## 💡 Why HospitalOS AI?

Traditional Hospital Management Systems focus on storing static data. **HospitalOS AI focuses on operational decision-making.** It blends real-time telemetry, 3D visualization, predictive analytics, and executive intelligence to empower clinical leadership.

---

## 🛠 Getting Started

### Prerequisites
Make sure you have Node.js (v20+) and `pnpm` (v10+) installed.

### Installation
Clone the repository and install all dependencies:
```bash
# Clone the repository
git clone https://github.com/lakshaysoni22/Hospital-OS-AI.git
cd Hospital-OS-AI

# Install dependencies (utilizing pnpm workspace)
pnpm install
```

### Running Locally
To launch all applications and services concurrently in development mode:
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to view the web application.

---

## 👨‍💻 Team (Code Slayers)
* **Lakshay Soni**
* **Daksh Chaudhary**
* **Bhavyanshi Vats**

---

## 📜 License
This project is licensed under the MIT License - see the LICENSE file for details.

---

<div align="center">

### ⭐ If you like this project, please give it a Star! ⭐

*Built with ❤️ by the **Code Slayers** team*

</div>
