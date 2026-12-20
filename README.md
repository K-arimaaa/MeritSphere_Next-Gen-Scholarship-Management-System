# MeritSphere — Next-Gen Scholarship Discovery & Application Management System

[![Architecture](https://img.shields.io/badge/Architecture-Clean%20Layered-blue.svg)]()
[![Stack](https://img.shields.io/badge/Stack-React%20%2B%20TypeScript%20%2B%20Express%20%2B%20Prisma-indigo.svg)]()
[![Tests](https://img.shields.io/badge/Tests-Vitest%20Passed-emerald.svg)]()
[![Database](https://img.shields.io/badge/Database-SQLite%20(Prisma%20ORM)-amber.svg)]()

> **Discover Opportunities. Match Your Potential. Achieve Your Dreams.**
>
> **MeritSphere** is a full-stack scholarship discovery, personalized matching, automated eligibility checking, application readiness, document vault, and deadline tracking platform built with a clean layered TypeScript architecture.

---

## Table of Contents

- [Project Aim & Vision](#1-project-aim--vision)
- [Technology Stack](#2-technology-stack)
- [High-Level System Architecture](#3-high-level-system-architecture)
- [Project Structure](#4-project-structure)
- [Pre-Seeded Evaluation Accounts (1-Click Demo)](#5-pre-seeded-evaluation-accounts-1-click-demo)
- [Quick Start Guide](#6-quick-start-guide)
- [Running Automated Tests & Builds](#7-running-automated-tests--builds)
- [Key Features & Workflows](#8-key-features--workflows)
- [Deployment](#9-deployment)
- [Contributors](#10-contributors)

---

## 1. Project Aim & Vision

Traditional scholarship hunting forces students to juggle scattered websites, disparate eligibility criteria, isolated document folders, and forgotten deadlines.

**MeritSphere unites the complete student application lifecycle under one roof:**

1. **Universal Discovery**: Open public exploration without forced registration, multi-facet filtering (degree, country, university, field, funding type, CGPA), and a side-by-side comparison matrix (up to 4 scholarships).
2. **Personalized Compatibility Engine**: Multi-factor scoring (0–100%) correlating student CGPA, field of study, destination preferences, and language proficiency, paired with plain-English rationales.
3. **Automated Eligibility Checker**: Real-time evaluation against program prerequisites, categorizing results into `Eligible`, `Partially Eligible`, or `Not Eligible` with missing-requirement breakdowns.
4. **Application Readiness System & Checklist**: An intelligent meter verifying profile completion, required document presence in the vault, and deadline safety margins before submission.
5. **Secure Academic Document Vault**: Upload credentials (transcripts, CVs, SOPs, recommendation letters, test scorecards) once and reuse them across unlimited applications with expiry tracking.
6. **Smart Urgency & Deadline Timeline**: Live countdowns, color-coded urgency alerts (Critical / Warning), and smart workload planning.
7. **Multi-Role Governance**: Dedicated portals for **Students**, **Scholarship Providers** (publishing opportunities & managing applicant pipelines), and **Administrators** (platform analytics, provider accreditation verification, and security audit logs).

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | **React 18 + TypeScript + Vite** | Modular component architecture, strict compile-time type safety, and fast builds |
| **Styling & UI** | **Tailwind CSS + Lucide Icons** | Responsive design system, dark/light theme support, and accessible UI controls |
| **Routing** | **React Router DOM (v6)** | Client-side routing (`HashRouter`) with role-based route guards (`STUDENT`, `PROVIDER`, `ADMIN`) |
| **Backend & REST API** | **Node.js + Express.js + TypeScript** | Layered architecture (*Controllers, Services, Middleware, Routes, Data Layer*) |
| **Database & ORM** | **Prisma ORM with SQLite** | Zero-config relational database with schema migrations, seeding, and PostgreSQL compatibility |
| **Security & Auth** | **JWT + BcryptJS + Zod** | Stateless authentication, Role-Based Access Control (RBAC), password hashing, and request validation |
| **File Management** | **Multer Document Vault** | Local file upload handling with MIME validation, categorization, and expiry tracking |
| **Testing** | **Vitest** | Automated unit tests for matching algorithms, eligibility rules, and readiness calculations |

---

## 3. High-Level System Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                              │
│   • Visitor Public Catalog & Compare     • Student Personal Dashboard  │
│   • Provider Opportunity Manager         • Administrator Command Center│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTP / REST API (JSON)
┌───────────────────────────────────▼────────────────────────────────────┐
│                           APPLICATION LAYER                            │
│   • Auth & RBAC (JWT / Bcrypt)           • Matching Service (0–100%)   │
│   • Eligibility Engine                   • Application Readiness Meter │
│   • Deadline & Workload Planner          • Milestone Badges Engine     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Prisma ORM (Type-Safe Queries)
┌───────────────────────────────────▼────────────────────────────────────┐
│                              DATA LAYER                                │
│   • Users & Profiles (Student/Provider)  • Scholarships & Universities │
│   • 9-Stage Applications                 • Reusable Document Vault     │
│   • Notifications & Audit Logs           • Badges & Success Stories    │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Project Structure

```text
MeritSphere_Next-Gen-Scholarship-Management-System/
├── .github/workflows/          # GitHub Actions CI/CD workflow for GitHub Pages
├── client/                     # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── api/                # REST API client
│   │   ├── components/         # Reusable UI components (ReadinessRing, Simulator, etc.)
│   │   ├── context/            # AuthContext & ThemeContext
│   │   ├── data/               # Static fallback dataset for offline/demo mode
│   │   ├── pages/              # Public, Student, Provider, and Admin pages
│   │   └── types/              # Shared TypeScript interfaces
│   ├── vite.config.ts
│   └── package.json
├── server/                     # Node.js + Express + Prisma backend
│   ├── prisma/
│   │   ├── schema.prisma       # Relational database schema
│   │   └── seed.ts             # Demo dataset seeder
│   ├── src/
│   │   ├── controllers/        # Route handlers
│   │   ├── middleware/         # JWT auth & RBAC middleware
│   │   ├── routes/             # Express API routes
│   │   ├── services/           # Matching, eligibility, readiness, deadline & audit services
│   │   ├── tests/              # Vitest unit test suites
│   │   └── index.ts            # Express server entry point
│   ├── .env.example
│   └── package.json
├── run_fullstack.bat           # One-click Windows launcher
├── package.json                # Root workspace scripts
└── README.md
```

---

## 5. Pre-Seeded Evaluation Accounts (1-Click Demo)

The system includes pre-seeded demo accounts with realistic data. You can sign in using the **Demo Switch** button in the navigation bar, the quick login buttons on `/login`, or these credentials:

| Role | Email | Password | Persona & Pre-Seeded Data |
|---|---|---|---|
| **Student** | `usmaan@meritsphere.edu` | `usmaan123` | **Usmaan Abdul Jaleel Shisha** (CGPA: 3.85, CS, IELTS: 7.5, 3 vault documents, 2 active applications, 4 badges unlocked) |
| **Scholarship Provider** | `provider@daad.de` | `password123` | **German Academic Exchange Service (DAAD)** (Accredited provider, 3 published scholarships, candidate review pipeline) |
| **Administrator** | `admin@meritsphere.edu` | `password123` | **Platform Director** (Full telemetry analytics, provider accreditation verifier, live security audit trail) |

---

## 6. Quick Start Guide

### Prerequisites
- **Node.js** (v18+ or v20+)
- **npm** (v9+)

### Option A: One-Click Instant Launch (Windows)
Double-click **`run_fullstack.bat`** in the project root directory. It will:
1. Verify Node.js and npm prerequisites.
2. Automatically install any missing root, server, or client dependencies.
3. Start both the Backend API (`http://localhost:5000`) and Vite Client (`http://localhost:5173`) concurrently.
4. Open your default web browser to `http://localhost:5173/`.

### Option B: Manual Terminal Launch

```bash
# 1. Clone the repository
git clone https://github.com/K-arimaaa/MeritSphere_Next-Gen-Scholarship-Management-System.git
cd MeritSphere_Next-Gen-Scholarship-Management-System

# 2. Install root, server, and client dependencies
npm run install:all

# 3. Configure environment variables (optional — defaults work out of the box)
cp server/.env.example server/.env

# 4. Setup SQLite database with Prisma schema & seed demo dataset
npm run setup:db

# 5. Launch both backend API and frontend client concurrently
npm run dev
```

Once running:
- **Frontend Web App**: `http://localhost:5173`
- **Backend REST API**: `http://localhost:5000`
- **API Health Check**: `http://localhost:5000/api/health`

---

## 7. Running Automated Tests & Builds

```bash
# Run backend unit tests (Vitest)
npm test

# Build both server and client for production
npm run build
```

Test coverage includes:
- `matching.test.ts`: Personalized score computation, degree/GPA weighting, and rationale explanation generation.
- `eligibility.test.ts`: Prerequisite rules verification, cut-offs, and `Eligible` / `Partially Eligible` / `Not Eligible` classification.
- `readiness.test.ts`: Readiness score percentage, missing document detection, and checklist generation.

---

## 8. Key Features & Workflows

### 1. Public Explorer & Side-by-Side Comparison
- Explore scholarships without logging in.
- Filter by country, university, degree level, field, funding type, and GPA.
- Select up to 4 scholarships to generate a side-by-side comparison matrix.

### 2. Personalized Student Portal
- **Dashboard**: Track applications across 9 stages (`Saved`, `Preparing`, `Documents Ready`, `Applied`, `Under Review`, `Shortlisted`, `Interview`, `Selected`, `Rejected`).
- **Readiness Meter**: Real-time progress ring checking profile completeness, eligibility, and required document uploads.
- **Match Simulator & Workload Planner**: Interactive what-if CGPA/test-score simulation and deadline workload planning.
- **Document Vault**: Upload transcripts, CVs, SOPs, and language scorecards with expiration alerts and document reuse.

### 3. Scholarship Provider Portal
- Post and update scholarship programs with custom eligibility criteria and deadlines.
- Review incoming candidate dossiers with attached documents and applicant CGPA.
- Make status decisions (`Under Review`, `Shortlisted`, `Interview`, `Selected`, `Rejected`) with interview feedback.

### 4. Administrator Command Center
- System analytics: Application conversion funnels, top countries, and popular fields.
- Provider accreditation verification toggles.
- Real-time security and administrative audit trail logging system events.

---

## 9. Deployment

- **GitHub Pages (Frontend Demo)**: Configured via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build and deploy `client/dist` automatically on pushes to `main`.
- **Full-Stack Hosting**: The Express API (`server/`) and React SPA (`client/`) can be deployed separately (e.g., Render/Railway for Node + PostgreSQL/SQLite, Vercel/GitHub Pages for the client).

---

## 10. Contributors

MeritSphere was developed collaboratively by:

- **Karimun Nahar Karima**
- **Didar Ibn Firoz**
- **Syeda Tasmia Zaman**

---

**MeritSphere — Making Scholarship Discovery and Application Preparation Simpler.**
