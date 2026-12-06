# Huurbaken — Full Project Plan

## Project Overview

**Company:** Huurbaken (fictional German company)
**Purpose:** Buys rented homes and buildings directly from owners in the Netherlands
**Type:** Lead generation website — property owners leave details, Huurbaken contacts them
**Deadline:** 24 hours (target: 6 hours)
**Developer:** Solo fullstack

---

## Brand Identity (from Google Stitch)

```
Primary Color:    #1B2F4E  (deep navy blue)
Accent Color:     #B8960C  (gold/olive)
Background:       #F8F8F8  (light gray)
Surface:          #FFFFFF  (white)
Text Primary:     #1A1A1A  (near black)
Text Muted:       #6B7280  (gray)
Success:          #16A34A  (green — thank you page)
Border:           #E5E7EB  (light gray)

Font Family:      Inter (Google Fonts)
Font Weights:     400 (body), 600 (subheading), 700 (heading)

Logo:             SVG wordmark — house icon (navy + gold) + "Huurbaken" text
Favicon:          House icon only (extracted from logo SVG)
```

---

## Tech Stack

| Layer       | Technology                  |
|-------------|-----------------------------|
| Framework   | Next.js 15 (App Router)     |
| Language    | TypeScript                  |
| Styling     | Tailwind CSS + shadcn/ui    |
| Database    | Supabase (hosted PostgreSQL)|
| ORM         | Prisma                      |
| i18n        | next-intl                   |
| Email       | Resend                      |
| Deploy      | Dokploy (Docker)            |

---

## Folder Structure

```
huurbaken/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx            # Root layout with locale + Inter font provider
│   │   ├── page.tsx              # Homepage — assembles all sections
│   │   └── thank-you/
│   │       └── page.tsx          # Thank you page after form submit
│   └── api/
│       └── leads/
│           └── route.ts          # POST /api/leads — save to DB + send email
├── components/
│   ├── ui/                       # shadcn/ui auto-generated components
│   ├── Navbar.tsx                # Logo left, nav links, NL/EN toggle, CTA button
│   ├── Hero.tsx                  # Headline, subheadline, 2 buttons, property image right
│   ├── TrustBadges.tsx           # 4 trust cards grid
│   ├── HowItWorks.tsx            # 3 numbered steps horizontal
│   ├── LeadForm.tsx              # Inline form on page (NOT modal)
│   └── Footer.tsx                # Logo, tagline, copyright
├── i18n/
│   ├── nl.json                   # Dutch translations
│   └── en.json                   # English translations
├── lib/
│   ├── prisma.ts                 # Prisma client singleton
│   ├── resend.ts                 # Resend email client
│   └── validations.ts            # Zod schema for lead form
├── prisma/
│   └── schema.prisma             # Database schema
├── public/
│   ├── logo.svg                  # Full logo (wordmark + icon)
│   ├── favicon.svg               # House icon only
│   └── hero-property.jpg         # Hero section property image (free stock)
├── middleware.ts                  # next-intl locale routing
├── i18n.ts                        # next-intl config
├── next.config.ts                 # Next.js config with next-intl plugin
├── .env.local                     # Environment variables (never commit)
├── Dockerfile                     # For Dokploy deployment
├── docker-compose.yml             # For Dokploy deployment
└── README.md                      # Logo, colors, fonts, setup instructions
```

---

## Pages & Sections

### Homepage (app/[locale]/page.tsx)
Sections in this exact order:
```
1. Navbar
   - Logo (SVG) on left
   - Nav links center: "How it works" | "Contact"
   - Right side: NL | EN language toggle + "Get free offer" CTA button (navy bg)

2. Hero
   - Left: badge pill ("Fast & Certain"), bold headline, subheadline, 2 buttons
   - Right: real property photo (Dutch building/apartment)
   - Background: white

3. TrustBadges
   - Section title: "Why Dutch property owners choose Huurbaken"
   - 4 cards in a row (icon + title + description):
     • 48hr response
     • No agent fees
     • Guaranteed offer
     • Tenants can stay
   - Background: light gray (#F8F8F8)

4. HowItWorks
   - Section title: "How it works"
   - 3 steps horizontal with navy numbered circles:
     • Step 1: Share your property details
     • Step 2: Receive an offer in 48 hours
     • Step 3: Direct transfer of the money
   - Background: white

5. LeadForm (INLINE — not modal)
   - Card centered on page, max-width 700px
   - Title: "Request your free property offer"
   - Subtitle: "Tell us about your property..."
   - Fields in grid layout:
     • First name + Last name (2 col)
     • Email + Phone (2 col)
     • Property address (full width)
     • Property type dropdown (full width)
     • Additional info textarea (optional, full width)
   - Submit button: full width, navy background, gold hover
   - Background: light gray (#F8F8F8)

6. Footer
   - Logo left
   - Tagline
   - Copyright right
   - Background: navy (#1B2F4E), text white
```

### Thank You Page (app/[locale]/thank-you/page.tsx)
```
- Centered card on white background
- Green checkmark icon (circle)
- Headline: "Thank you for your request"
- Subtext: "We will contact you within 48 hours about your property"
- "Back to home" button (navy)
```

---

## Database Schema (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Lead {
  id              String       @id @default(cuid())
  firstName       String
  lastName        String
  email           String
  phone           String
  propertyAddress String
  propertyType    PropertyType
  message         String?
  locale          String       @default("nl")
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt
}

enum PropertyType {
  APARTMENT
  HOUSE
  BUILDING
  COMMERCIAL
  OTHER
}
```

---

## Environment Variables (.env.local)

```env
# Supabase
DATABASE_URL="postgresql://..."

# Resend
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="noreply@huurbaken.nl"
RESEND_TO_EMAIL="info@huurbaken.nl"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## i18n Translations

### Dutch (i18n/nl.json)
```json
{
  "nav": {
    "howItWorks": "Hoe het werkt",
    "contact": "Contact",
    "getOffer": "Gratis bod aanvragen"
  },
  "hero": {
    "badge": "Snel & Zeker",
    "headline": "Verkoop uw verhuurde woning direct met zekerheid",
    "subheadline": "Huurbaken koopt verhuurde woningen en gebouwen direct van eigenaren in heel Nederland. Geen makelaar, geen open huizen, geen gedoe.",
    "cta": "Gratis bod aanvragen",
    "secondaryCta": "Hoe het werkt"
  },
  "trust": {
    "title": "Waarom Nederlandse eigenaren kiezen voor Huurbaken",
    "fast": {
      "title": "Binnen 48 uur reactie",
      "desc": "Wij nemen binnen 48 uur contact met u op na uw aanvraag."
    },
    "noAgent": {
      "title": "Geen makelaar nodig",
      "desc": "Geen makelaarskosten, geen open huizen, geen gedoe."
    },
    "guaranteed": {
      "title": "Gegarandeerd bod",
      "desc": "U ontvangt altijd een eerlijk en transparant bod van ons."
    },
    "tenants": {
      "title": "Huurders mogen blijven",
      "desc": "Wij kopen verhuurde panden — uw huurders hoeven niet te vertrekken."
    }
  },
  "howItWorks": {
    "title": "Hoe het werkt",
    "subtitle": "In drie eenvoudige stappen verkoopt u uw pand aan Huurbaken.",
    "step1": {
      "title": "Deel uw pandgegevens",
      "desc": "Vul het formulier in met uw contactgegevens en informatie over uw pand."
    },
    "step2": {
      "title": "Ontvang een bod binnen 48 uur",
      "desc": "Wij beoordelen uw aanvraag en nemen contact op met een eerlijk bod."
    },
    "step3": {
      "title": "Directe overdracht van het geld",
      "desc": "Na akkoord regelen wij alles. U ontvangt het geld direct op uw rekening."
    }
  },
  "form": {
    "title": "Vraag uw gratis bod aan",
    "subtitle": "Vertel ons over uw pand. Wij nemen binnen 48 uur contact met u op.",
    "firstName": "Voornaam",
    "lastName": "Achternaam",
    "email": "E-mailadres",
    "phone": "Telefoonnummer",
    "propertyAddress": "Adres van het pand",
    "propertyType": "Type pand",
    "propertyTypes": {
      "APARTMENT": "Appartement",
      "HOUSE": "Woning",
      "BUILDING": "Gebouw",
      "COMMERCIAL": "Commercieel vastgoed",
      "OTHER": "Anders"
    },
    "message": "Aanvullende informatie (optioneel)",
    "messagePlaceholder": "Vertel ons meer over uw pand, huurders, of andere relevante details.",
    "submit": "Aanvraag versturen",
    "submitting": "Versturen...",
    "error": "Er is iets misgegaan. Probeer het opnieuw."
  },
  "thankYou": {
    "headline": "Bedankt voor uw aanvraag",
    "subtext": "Wij nemen binnen 48 uur contact met u op over uw pand.",
    "backHome": "Terug naar home"
  },
  "footer": {
    "tagline": "Huurbaken koopt verhuurde woningen en gebouwen direct van eigenaren.",
    "rights": "Alle rechten voorbehouden."
  }
}
```

### English (i18n/en.json)
```json
{
  "nav": {
    "howItWorks": "How it works",
    "contact": "Contact",
    "getOffer": "Get free offer"
  },
  "hero": {
    "badge": "Fast & Certain",
    "headline": "Sell your rented property directly with certainty",
    "subheadline": "Huurbaken buys rented homes and buildings directly from owners across the Netherlands. No agent, no open houses, no hassle.",
    "cta": "Get free offer",
    "secondaryCta": "How it works"
  },
  "trust": {
    "title": "Why Dutch property owners choose Huurbaken",
    "fast": {
      "title": "Response within 48 hours",
      "desc": "We will contact you within 48 hours after your request."
    },
    "noAgent": {
      "title": "No agent needed",
      "desc": "No agent fees, no open houses, no hassle."
    },
    "guaranteed": {
      "title": "Guaranteed offer",
      "desc": "You always receive a fair and transparent offer from us."
    },
    "tenants": {
      "title": "Tenants can stay",
      "desc": "We buy rented properties — your tenants do not have to leave."
    }
  },
  "howItWorks": {
    "title": "How it works",
    "subtitle": "In three simple steps you sell your property to Huurbaken.",
    "step1": {
      "title": "Share your property details",
      "desc": "Fill in the form with your contact details and property information."
    },
    "step2": {
      "title": "Receive an offer in 48 hours",
      "desc": "We review your request and contact you with a fair offer."
    },
    "step3": {
      "title": "Direct transfer of the money",
      "desc": "After agreement we handle everything. You receive the money directly."
    }
  },
  "form": {
    "title": "Request your free property offer",
    "subtitle": "Tell us about your property. We will contact you within 48 hours.",
    "firstName": "First name",
    "lastName": "Last name",
    "email": "Email address",
    "phone": "Phone number",
    "propertyAddress": "Property address",
    "propertyType": "Property type",
    "propertyTypes": {
      "APARTMENT": "Apartment",
      "HOUSE": "House",
      "BUILDING": "Building",
      "COMMERCIAL": "Commercial property",
      "OTHER": "Other"
    },
    "message": "Additional information (optional)",
    "messagePlaceholder": "Tell us more about your property, tenants, or other relevant details.",
    "submit": "Send request",
    "submitting": "Sending...",
    "error": "Something went wrong. Please try again."
  },
  "thankYou": {
    "headline": "Thank you for your request",
    "subtext": "We will contact you within 48 hours about your property.",
    "backHome": "Back to home"
  },
  "footer": {
    "tagline": "Huurbaken buys rented homes and buildings directly from owners.",
    "rights": "All rights reserved."
  }
}
```

---

## Zod Validation Schema

```typescript
// lib/validations.ts
import { z } from 'zod'

export const leadSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().min(10).max(20),
  propertyAddress: z.string().min(5).max(200),
  propertyType: z.enum(['APARTMENT', 'HOUSE', 'BUILDING', 'COMMERCIAL', 'OTHER']),
  message: z.string().max(500).optional(),
  locale: z.enum(['nl', 'en']).default('nl'),
})

export type LeadInput = z.infer<typeof leadSchema>
```

---

## API Route Logic

```typescript
// app/api/leads/route.ts

// POST /api/leads
// 1. Parse + validate body with Zod leadSchema
// 2. Save to Supabase via Prisma: prisma.lead.create()
// 3. Send email via Resend to RESEND_TO_EMAIL
//    Subject: "New property lead — [firstName] [lastName]"
//    Body: all form fields listed
// 4. Redirect to /[locale]/thank-you on success
// 5. Return 400 on validation error
// 6. Return 500 on server error
```

---

## Language Switch Logic

```
- middleware.ts detects locale from URL prefix (/nl or /en)
- Default locale: nl (Dutch)
- Navbar toggle: "NL | EN" — clicking switches locale
- next-intl useTranslations() used for ALL text
- NO hardcoded Dutch or English text anywhere in components
- Switching language keeps user on same page (same path, different locale prefix)
```

---

## Dockerfile

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## Setup Commands (Run in This Exact Order)

```bash
# 1. Create Next.js app
npx create-next-app@latest huurbaken --typescript --tailwind --eslint --app --src-dir=false

# 2. Enter project
cd huurbaken

# 3. Install dependencies
npm install prisma @prisma/client next-intl resend zod @hookform/resolvers react-hook-form

# 4. Install shadcn/ui
npx shadcn@latest init

# 5. Install shadcn components
npx shadcn@latest add button input label select textarea card badge dialog

# 6. Initialize Prisma
npx prisma init

# 7. After setting DATABASE_URL in .env.local
npx prisma migrate dev --name init
npx prisma generate
```

---

## Task Checklist

```
PHASE 1 — Setup (30 min)
  [ ] Run setup commands above in order
  [ ] Create folder structure manually
  [ ] Copy .env.local — add Supabase + Resend keys
  [ ] Copy prisma/schema.prisma
  [ ] Run prisma migrate dev --name init
  [ ] Copy i18n/nl.json and i18n/en.json
  [ ] Set up middleware.ts
  [ ] Set up i18n.ts
  [ ] Set up next.config.ts
  [ ] Add Inter font in app/[locale]/layout.tsx

PHASE 2 — Components (90 min)
  [ ] public/logo.svg — place Stitch logo SVG
  [ ] public/favicon.svg — house icon only
  [ ] public/hero-property.jpg — free stock Dutch property photo
  [ ] Navbar.tsx — logo + nav + NL/EN toggle + CTA button
  [ ] Hero.tsx — headline + subheadline + buttons + image
  [ ] TrustBadges.tsx — 4 cards
  [ ] HowItWorks.tsx — 3 steps
  [ ] LeadForm.tsx — react-hook-form + zod + API call
  [ ] Footer.tsx — navy background

PHASE 3 — Backend (45 min)
  [ ] lib/prisma.ts — Prisma singleton
  [ ] lib/resend.ts — Resend client
  [ ] lib/validations.ts — Zod schema
  [ ] app/api/leads/route.ts — save + email + redirect

PHASE 4 — Pages (30 min)
  [ ] app/[locale]/layout.tsx — locale provider + Inter font
  [ ] app/[locale]/page.tsx — assemble all components
  [ ] app/[locale]/thank-you/page.tsx — success page

PHASE 5 — i18n + Language Switch (30 min)
  [ ] All components use useTranslations() — no hardcoded text
  [ ] Language toggle in Navbar works (nl ↔ en)
  [ ] Test: switch language on homepage
  [ ] Test: switch language on thank-you page

PHASE 6 — Testing (45 min)
  [ ] Form submits successfully
  [ ] Lead saved in Supabase dashboard
  [ ] Email received in Resend logs
  [ ] Redirect to /nl/thank-you works
  [ ] Mobile responsive — 375px
  [ ] Tablet responsive — 768px
  [ ] Desktop responsive — 1280px
  [ ] Language switch works on all breakpoints

PHASE 7 — Deploy (30 min)
  [ ] Dockerfile in root
  [ ] Push to public GitHub repo
  [ ] Connect repo in Dokploy
  [ ] Add all env variables in Dokploy dashboard
  [ ] Deploy
  [ ] Verify live HTTPS URL works
  [ ] Test form on live URL

PHASE 8 — Submission (15 min)
  [ ] README.md — logo, colors, fonts, setup instructions
  [ ] Export logo SVG + favicon from Stitch
  [ ] Reply to assessment email with:
        • Live HTTPS link
        • GitHub repo link
        • Logo SVG + favicon attached
        • Color codes + font names
```

---

## README.md Template

```markdown
# Huurbaken

Lead generation website for Huurbaken — a company that buys 
rented homes and buildings directly from owners in the Netherlands.

## Live URL
https://huurbaken.yourdomain.com

## Brand Identity

### Logo
SVG logo with house icon and wordmark. Files in /public:
- logo.svg (full logo)
- favicon.svg (icon only)

### Colors
| Name       | Hex       | Usage              |
|------------|-----------|--------------------|
| Primary    | #1B2F4E   | Navy — main brand  |
| Accent     | #B8960C   | Gold — highlights  |
| Background | #F8F8F8   | Light gray         |
| Surface    | #FFFFFF   | White cards        |
| Text       | #1A1A1A   | Body text          |
| Success    | #16A34A   | Green — thank you  |

### Font
**Inter** — Google Fonts
Weights: 400, 600, 700

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Prisma + Supabase (PostgreSQL)
- next-intl (Dutch + English)
- Resend (email notifications)
- Dokploy (Docker deployment)

## Local Setup
cp .env.example .env.local
# Add your keys

npm install
npx prisma migrate dev
npm run dev
```

---

## Copilot Instructions (Read Before Every Coding Session)

```
Project: Huurbaken — Next.js 15 lead generation website
Stack: TypeScript, Tailwind CSS, shadcn/ui, Prisma, Supabase, next-intl, Resend

STRICT RULES — always follow these:
1. TypeScript only — no plain JS
2. Tailwind CSS only — no inline styles, no custom CSS files
3. shadcn/ui components — use Button, Input, Label, Select, Textarea, Card
4. next-intl useTranslations() — ALL visible text, never hardcode Dutch or English
5. Mobile first — sm: md: lg: breakpoints
6. Primary color: #1B2F4E (use Tailwind: bg-[#1B2F4E])
7. Accent color: #B8960C (use Tailwind: text-[#B8960C])
8. Font: Inter (already loaded in layout.tsx)
9. Form: react-hook-form + zod resolver (leadSchema from lib/validations.ts)
10. After form submit: POST to /api/leads, then redirect to /[locale]/thank-you
11. Logo: always use <Image> from next/image, src="/logo.svg"
12. Locale prefix: always /nl/... or /en/... — never hardcode locale
13. Lead form is INLINE on homepage — NOT a modal
14. Thank you page is a SEPARATE page at /[locale]/thank-you

DESIGN (match Stitch design exactly):
- Navbar: white bg, logo left, links center, toggle + button right
- Hero: white bg, text left, property photo right
- TrustBadges: light gray bg (#F8F8F8), 4 cards in grid
- HowItWorks: white bg, 3 steps with navy numbered circles
- LeadForm: light gray bg, centered card max-w-2xl
- Footer: navy bg (#1B2F4E), white text
```
