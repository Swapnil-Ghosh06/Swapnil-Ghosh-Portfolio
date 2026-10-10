---
path: /stories/ecosphere/
class: stories
slug: ecosphere
color: rgba(16,185,129,0.18)
cover: /assets/thoughtscovers.jpg
tags:
  - Hackathon
  - Real-Time
  - React
title: EcoSphere — ESG Platform in 8 Hours
date: 2026-07-12T00:00:00.000Z
---

## 8 hours. 3 developers. A full-stack real-time ESG compliance platform

EcoSphere was built at the **Odoo Hackathon 2K26** (Virtual Round) — an 8-hour online coding sprint. I served as **Frontend Lead**, owning the complete frontend architecture, UI implementation, and real-time client layer.

---

### What is EcoSphere?

An ESG (Environmental, Social, Governance) management platform designed to replace messy spreadsheets with a single, real-time dashboard for tracking sustainability, employee participation, and compliance.

### What We Shipped in 8 Hours

#### 🌱 Carbon Tracking

Live Scope 1/2/3 emissions tracking with auto-calculated breakdowns. Charts update in real time as new data comes in.

#### 🤝 CSR Gamification Engine

- XP system for employee actions
- Auto-awarded badges
- Reward redemption catalog
- Real-time leaderboard (Socket.IO-powered, no refresh needed)

#### 🛡️ Governance Module

Policy management, audit log, compliance SLA dashboard — all integrated with the backend REST API.

#### 📊 Executive Dashboard

Ties everything together with live Socket.IO updates across all panels.

---

### My Specific Contributions

- Full frontend architecture decisions (React 19, Zustand for state, Recharts for data viz)
- Dashboard UI implementation — layout, real-time data binding, Socket.IO client integration
- Gamification UI — XP animations (GSAP), badge award flow (Framer Motion), leaderboard component
- Social module — employee participation feed
- Production-level debugging under hackathon time pressure

---

### Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript 6, Vite 8, Zustand 5 |
| Data Viz | Recharts 3 |
| Animation | Framer Motion 12, GSAP 3 |
| Real-time | Socket.IO Client 4 |
| HTTP | Axios 1, React Router 7 |
| UI | React Hot Toast, Lucide React |
| Backend | Node.js, Express, TypeScript, Prisma 5, PostgreSQL 16, Socket.IO 4, Zod, JWT |
| Infra | Docker Compose (PostgreSQL + pgAdmin) |

---

**Team Members:** Swapnil Ghosh (Frontend Lead), Vedesh S Khatri, Aman Jain  
**Event:** Odoo Hackathon 2K26 · Virtual Round · Submitted
