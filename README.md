# LensLink (Photographly)

LensLink is a two-sided marketplace where customers can discover, compare, and book photographers, and photographers can showcase portfolios, manage packages, and handle bookings.

This repository is currently an **MVP scaffold** built from the project PRDs:
- `photographer_booking_marketplace_prd.md` (product PRD)
- `technical_prd.md` (technical PRD)

## What’s included

- Next.js (App Router) + TypeScript + Tailwind CSS scaffold
- Public pages: home, discover/search, photographer profile, categories, how it works
- Auth route scaffolds: sign in, register (customer/photographer)
- Dashboard/admin route scaffolds
- Mock data for photographer listings (no backend yet)
- Environment variable template (`.env.example`)

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local env file (optional for now):
   ```bash
   copy .env.example .env.local
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run start` - run production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript checks

## Project structure

```text
src/
  app/                 # App Router routes (public, auth, dashboard, admin)
  components/          # Shared UI components
  config/              # Site config
  lib/                 # Utilities/mock data (temporary)
  types/               # Shared domain types
```

## Next implementation steps (from technical PRD)

1. Set up PostgreSQL + ORM/migrations and real domain schema
2. Implement authentication and role-based access control
3. Replace mock data with real profile/package/search APIs
4. Build booking request + status state machine
5. Add messaging, payments/webhooks, reviews, and admin moderation

## Notes

- This scaffold uses remote Unsplash images for demo content; configure image domains in `next.config.ts`.
- Before production, add real auth, validation, rate limiting, audit logging, and payment/webhook idempotency.
