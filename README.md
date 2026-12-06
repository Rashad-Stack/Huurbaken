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
```bash
cp .env.example .env.local
# Add your keys

npm install
npx prisma migrate dev
npm run dev
```
