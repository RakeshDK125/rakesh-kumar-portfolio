# Portfolio Architecture & Design Plan

## Design Identity: Midnight Intelligence
- **Dark Palette:** Primary `#080D18`, Secondary `#111827`, Elevated `#172033`, Primary Accent `#60A5FA`, Action Accent `#2563EB`, Secondary Accent `#22D3EE`, Primary Text `#F8FAFC`, Secondary Text `#94A3B8`, Borders `#253043`.
- **Light Palette:** Primary `#F8FAFC`, Secondary `#FFFFFF`, Elevated `#F1F5F9`, Primary Text `#0F172A`, Secondary Text `#475569`, Primary Accent `#1D4ED8`, Secondary Accent `#0E7490`, Borders `#E2E8F0`.
- **Typography:** `Geist` for headings and body text; `Geist Mono` selectively for technical labels and metadata.
- **Theme Persistence:** Pre-paint `<head>` initialization script paired with `ThemeProvider` supporting Dark, Light, and System preferences without hydration mismatch or flashing.

## Route Structure
- `/` — Single-page recruiter-first portfolio (`Hero`, `About`, `Research`, `Projects`, `Skills`, `GitHub & Open Source`, `Education`, `Professional Profiles`, `Contact`, `Footer`)
- `/research` — Dedicated Adaptive Digital Twin Research overview, objective, methodology, and architecture
- `/projects/[slug]` — Static-generated detail pages for all six approved featured works with interactive conceptual diagrams, verified technology tags, and sequence navigation
- `/api/contact` — Server-validated contact endpoint with Zod, honeypot, rate limiting, and Resend integration
- `/sitemap.xml` & `/robots.txt` — Dynamic canonical metadata routes

## Featured Works (Strictly Curated)
1. Adaptive Digital Twin Research
2. Real-Time Explainable Log Anomaly Detection
3. MediAssist — AI-Powered Medical Assistant
4. Data-Driven HR Analytics
5. Blockchain-Based Fake Product Identification
6. GPU-SAGE — Multi-Agent GPU Intelligence Platform
