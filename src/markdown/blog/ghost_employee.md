---
path: /stories/ghost-employee/
class: stories
slug: ghost-employee
color: rgba(239,68,68,0.15)
cover: /assets/figma.jpg
tags:
  - AI/ML
  - Full-Stack
  - Agents
title: GhostEmployee — Autonomous AI Task Delegation
date: 2026-05-01T00:00:00.000Z
---

## Not a chatbot — A proactive AI agent that runs your task queue via Slack

GhostEmployee is a next-generation AI agent orchestration platform. It bridges team communication channels (Slack) with automated execution environments — the key distinction from a reactive LLM chat is that it **proactively schedules and delegates**, rather than responding to prompts.

---

### The Architecture

```text
Slack Bot → FastAPI Agent → Task Queue → Execution
                ↓
         React Dashboard (live telemetry)
                ↓
        CoWork Terminal (direct agent interface)
```

The system listens to Slack channels, parses intent, creates structured task objects, schedules them, and executes — reporting back to the channel with results.

---

### Key Technical Challenges Solved

**1. PowerShell/uvicorn incompatibility (Windows dev)**  
Uvicorn's default server mode conflicts with PowerShell's event loop. Fixed via explicit `asyncio.set_event_loop_policy(WindowsSelectorEventLoopPolicy())` and process management.

**2. DATABASE_URL crash loops**  
PostgreSQL connection string parsing failed on certain env configs. Built a robust fallback to in-memory storage so the system maintains **100% uptime** even when the DB is unavailable.

**3. Proactive scheduling vs reactive chat**  
Most "AI agents" are just LLM wrappers that respond to prompts. GhostEmployee uses a separate scheduling layer that fires tasks based on time, dependencies, and priorities — without waiting for user input.

---

### React Dashboard

- **Live telemetry** — real-time task status tracking, execution logs, and agent health metrics
- **CoWork terminal** — direct command interface to the agent
- **GSAP animations** — full Coffee palette theme (burgundy, cream, espresso)
- **Real-time updates** — WebSocket connection to FastAPI backend

---

### Tech Stack & Tools

- **Backend:** FastAPI, Python, PostgreSQL / In-memory fallback
- **Bot:** Slack Bot SDK
- **Frontend:** React, GSAP, Vite
- **Infrastructure:** Docker, Vercel (dashboard)

---

**Status:** Active · GitHub: [Ghost-employee](https://github.com/Swapnil-Ghosh06/Ghost-employee)
