<div align="center">
  <img src="public/logo.svg" alt="Huurbaken Logo" width="280" />
  
  <h3>Direct property acquisition from landlords across the Netherlands</h3>

  <p>
    <a href="https://huurbaken-eight.vercel.app/nl">
      <img src="https://img.shields.io/badge/Live-huurbaken.vercel.app-1B2F4E?style=for-the-badge&logo=vercel" alt="Live Site" />
    </a>
    <a href="https://github.com/Rashad-Stack/Huurbaken">
      <img src="https://img.shields.io/badge/GitHub-Rashad--Stack%2FHuurbaken-181717?style=for-the-badge&logo=github" alt="GitHub" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-16.5.0-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  </p>

  <br />


</div>

---

## Overview

**Huurbaken** is a lead generation website for a fictional German property acquisition company that buys rented homes and buildings directly from owners in the Netherlands — no agents, no open houses, no hassle.

Property owners visit the site, leave their contact details and property information, and Huurbaken's team reaches out within 48 hours with a binding offer.

---

## Features

- **Bilingual** — Full Dutch and English support with seamless language switching (`/nl` and `/en`)
- **Lead Capture Form** — Validated form that saves submissions to PostgreSQL and triggers an email notification
- **Fully Responsive** — Optimised for mobile (375px), tablet (768px) and desktop (1280px+)
- **End-to-End Tested** — Playwright test suite covering all critical user flows
- **Email Notifications** — Instant email alert via Resend on every form submission
- **SEO Ready** — Metadata, Open Graph tags and semantic HTML throughout

---

## Brand Identity

### Logo

| File | Usage |
|------|-------|
| `public/logo.svg` | Full wordmark — navbar and email |
| `public/favicon.svg` | Icon only — browser tab and favicon |
| `app/icon.svg` | Next.js app icon |

### Colour Palette

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| 🟦 | Navy (Primary) | `#1B2F4E` | Brand colour, navbar, buttons, footer |
| 🟨 | Gold (Accent) | `#B8960C` | Highlights, step numbers, badges |
| ⬜ | Surface | `#FFFFFF` | Cards, form background |
| 🔲 | Background | `#F8F8F8` | Page sections |
| ⚫ | Text | `#1A1A1A` | Body copy |
| 🩶 | Muted | `#6B7280` | Subtitles, captions |
| 🟩 | Success | `#16A34A` | Thank you page indicator |

### Typography

| Role | Font | Weights |
|------|------|---------|
| Primary | [Inter](https://fonts.google.com/specimen/Inter) — Google Fonts | 400 · 600 · 700 |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.5.0 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Database | Supabase (PostgreSQL) |
| ORM | Prisma 5 |
| i18n | next-intl (Dutch + English) |
| Email | Resend |
| Testing | Playwright |
| Deployment | Vercel |

---

## Project Structure

```
Huurbaken/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx          # Root layout with locale + Inter font
│   │   ├── page.tsx            # Homepage
│   │   └── thank-you/
│   │       └── page.tsx        # Post-submission success page
│   └── api/
│       └── leads/
│           └── route.ts        # POST endpoint — save lead + send email
├── components/
│   ├── Navbar.tsx              # Logo, nav links, language toggle, CTA
│   ├── Hero.tsx                # Headline, subheadline, property image
│   ├── TrustBadges.tsx         # 4 trust indicator cards
│   ├── HowItWorks.tsx          # 3-step process section
│   ├── LeadForm.tsx            # Validated lead capture form
│   └── Footer.tsx              # Footer with logo and tagline
├── i18n/
│   ├── nl.json                 # Dutch translations
│   └── en.json                 # English translations
├── lib/
│   ├── prisma.ts               # Prisma client singleton
│   ├── resend.ts               # Resend email client
│   └── validations.ts          # Zod schema for form validation
├── prisma/
│   └── schema.prisma           # Database schema
├── public/
│   ├── logo.svg                # Full logo (SVG)
│   ├── favicon.svg             # Icon only (SVG)
│   └── hero-property.jpg       # Hero section image
└── tests/
    └── huurbaken.spec.ts       # Playwright E2E test suite
```

---

## Local Setup

### Prerequisites

- Node.js 20+
- A [Supabase](https://supabase.com) project (free tier works)
- A [Resend](https://resend.com) account (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/Rashad-Stack/Huurbaken.git
cd Huurbaken
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
# Supabase — get from Settings → Database → URI
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"

# Resend — get from resend.com → API Keys
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="onboarding@resend.dev"
RESEND_TO_EMAIL="you@example.com"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Run database migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/nl` by default.

---

## Running Tests

```bash
# Run all Playwright tests
npx playwright test

# Run with UI mode
npx playwright test --ui

# View HTML report
npx playwright show-report
```

---

## Deployment

The project is deployed on **Vercel** with environment variables configured in the Vercel dashboard.

**Live:** [https://huurbaken-eight.vercel.app/nl](https://huurbaken-eight.vercel.app/nl)

---

## Assessment Notes

Built as part of the **Marstark Senior Web Developer — AI-Native Builder** assessment.

- Time taken: ~6 hours
- AI tools used: Claude (planning + architecture), GitHub Copilot with Nemotron 3 (coding), Google Stitch (UI/UX design)
- All code written, reviewed and tested by the developer

---

<div align="center">
  <sub>© 2026 Huurbaken B.V. All rights reserved.</sub>
</div>
