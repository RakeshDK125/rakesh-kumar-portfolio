# Rakesh Kumar K — Professional Portfolio

A production-ready personal portfolio built with Next.js App Router, React, TypeScript (strict mode), Tailwind CSS, and Motion, using the **Midnight Intelligence** design system.

## Focus Areas
- Artificial Intelligence & Machine Learning
- Generative AI & Multi-Agent Systems
- Data Science & Analytics
- Data Engineering & Observability

## Tech Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`)
- **Styling & Motion:** Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Fonts:** Geist & Geist Mono (`next/font/google`)
- **Backend & Validation:** Next.js Route Handlers (`POST /api/contact`), Zod, Resend, Official GitHub REST API
- **Quality Assurance:** ESLint, TypeScript compiler, Playwright, Axe (`@axe-core/playwright`)

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables
Copy `.env.example` to `.env.local` and configure as needed:
- `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL
- `GITHUB_TOKEN` — Optional server-side GitHub API token for higher rate limits
- `RESEND_API_KEY` — Resend API key for contact form delivery
- `CONTACT_FROM_EMAIL` — Verified sender address for Resend
- `CONTACT_TO_EMAIL` — Destination email (`rakeshkarna05@gmail.com`)

> Note: Until `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are configured, the unavailable contact form remains hidden while email, phone, copy actions, and LinkedIn links stay active.

## Documentation Index
- [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md) — Architecture and design system plan
- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) — Verified implementation log
- [CONTENT_REQUIREMENTS.md](CONTENT_REQUIREMENTS.md) — Content boundaries and pending confirmations
- [UPDATE_GUIDE.md](UPDATE_GUIDE.md) — Step-by-step instructions to update content, résumé, portrait, and projects
- [FINAL_QA_REPORT.md](FINAL_QA_REPORT.md) — Executed QA, Playwright, accessibility, and build results
