---
path: /stories/brokeboy/
class: stories
slug: brokeboy
color: rgba(245,158,11,0.15)
cover: /assets/portfolio.jpeg
tags:
  - Full-Stack
  - Finance
  - Animation
title: BrokeBoy — Full-Stack Expense Tracker
date: 2026-04-01T00:00:00.000Z
---

## A student expense tracker that actually looks good — dark glassmorphism UI, full-stack, deployed

BrokeBoy started as a FOSS Club project submission and became one of my most complete full-stack builds. It tracks expenses, formats in INR, shows budget analytics, and ships with a set of custom-built animated UI components.

**Live Application:** [brokeboy.vercel.app](https://brokeboy.vercel.app)

---

### What's Inside

#### Frontend

- Dark glassmorphism UI with `backdrop-filter` blur panels
- INR currency formatting throughout
- Budget analytics with visual breakdowns
- Animated components (all custom-built):
  - `ExpandingCards` — smooth expand/collapse with layout animations
  - `LiquidGlassButton` — dynamic distortion hover effect
  - `MultistepForm` — smooth wizard transitions
  - `ShuffleNumber` — counter with slot-machine animation
  - `Toast` — success/error notifications with spring physics

#### Backend

- REST API with Node.js + Express
- MongoDB Atlas for persistence
- Auth with JWT
- Originally local server → migrated to Vercel serverless functions

#### Challenge: Live RSS Integration

Integrated a live finance news RSS feed into the dashboard. Hit CORS issues with client-side fetch — solved by routing the RSS fetch through a Vercel API endpoint as a proxy.

---

### Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Framer Motion, GSAP |
| Backend | Node.js, Express, MongoDB Atlas |
| Deployment | Vercel (frontend + serverless functions) |
| Auth | JWT |

---

**Status:** Deployed · [brokeboy.vercel.app](https://brokeboy.vercel.app)  
**Context:** FOSS Club finalist project submission
