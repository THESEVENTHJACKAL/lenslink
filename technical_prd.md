# Technical Product Requirements Document (Technical PRD)

## Photographer Booking Marketplace (LensLink)

**Version:** 1.0  
**Date:** 2026-12-19  
**Status:** Draft for engineering planning  
**Based on:** `photographer_booking_marketplace_prd.md` (Product PRD v1.0)  
**Product type:** Responsive two-sided web marketplace

---

## 1. Purpose and Scope

This document translates the product PRD into an implementation-ready technical plan for the LensLink MVP. It defines system architecture, data model, APIs, integrations, security controls, operational requirements, and delivery milestones.

### In scope (MVP)
- Customer and photographer authentication and role-based access.
- Photographer onboarding, public profiles, portfolio management, and service packages.
- Discovery: category browsing, search, filters, sorting, photographer detail pages.
- Booking request lifecycle with availability checks and status tracking.
- In-platform messaging tied to bookings/conversations.
- Payment checkout, payment status tracking, refunds, and payout records.
- Reviews for eligible completed bookings.
- In-app and email notifications.
- Admin moderation, verification review, and marketplace operations.
- Responsive web experience (desktop/tablet/mobile).

### Out of scope (MVP)
- Native mobile apps.
- Real-time external calendar sync (Google/Apple/Outlook) beyond manual availability.
- Instant booking (can be feature-flagged for Phase 2).
- AI-assisted discovery/brief generation.
- Multi-currency/multi-region tax automation beyond a single launch market configuration.
- Team/studio multi-seat accounts.

### Technical goals
1. Ship a secure, reliable MVP that supports the end-to-end booking journey.
2. Keep the architecture simple and modular enough to evolve (instant booking, maps, analytics, payouts automation).
3. Protect marketplace trust: consistent booking/payment state, safe content handling, auditable admin actions.
4. Make performance and image delivery first-class.

---

## 2. Assumptions and Constraints

### Assumptions (to confirm before build)
- **Launch market:** single country/city cluster at launch (one primary currency, one timezone default with per-booking timezone support).
- **Booking model (MVP):** request-and-accept only; photographer confirms before booking is finalized.
- **Payment model (MVP):** deposit or full payment at acceptance (configurable per package); balance tracking supported, balance collection can be manual/off-platform in MVP if required by provider choice (decision needed).
- **Payment provider:** Stripe (recommended for marketplace support) or equivalent with hosted checkout/payment elements, webhooks, and Connect-style payouts.
- **Media:** images only for MVP portfolios (JPEG/PNG/WebP); video later.
- **Messaging:** text-only in MVP; attachments Phase 2.
- **Verification:** email verification required; identity/business verification optional/manual review flow.

### Constraints
- Do not store raw card data or sensitive identity document contents in application DB.
- Booking confirmation must be transactional and idempotent across retries/webhooks.
- System must be operable by a small team (managed services preferred over self-hosted infrastructure).
- GDPR-like privacy basics supported (consent, data export/delete request handling) with jurisdiction-specific legal review before launch.

---

## 3. System Architecture

### 3.1 High-level architecture

**Approach:** Modular monolith for MVP (single deployable backend + web app) with clear domain boundaries. This minimizes operational overhead while preserving a path to service extraction.

```text
[Browser (Responsive Web)]
        |
        | HTTPS
        v
[Next.js Web App (App Router)]
  - SSR/SSG for public pages
  - Auth-protected dashboards
  - API route handlers / BFF
        |
        v
[Application Service Layer]
  - Auth & Users
  - Profiles & Portfolio
  - Search & Discovery
  - Booking & Availability
  - Messaging
  - Payments & Payouts
  - Reviews & Notifications
  - Admin & Moderation
        |
   +----+----+----------------+-------------------+----------------+
   |         |                |                   |                |
   v         v                v                   v                v
[PostgreSQL] [Object Storage] [Search Index] [Email/SMS Provider] [Payment Provider]
 (primary)   (images)         (Postgres FTS   (transactional)      (Stripe/etc)
                              or OpenSearch)
   |
   v
[Background Worker / Job Queue]
  - webhooks processing
  - notifications
  - image processing
  - reminders/payout sync
```

### 3.2 Component responsibilities

- **Web App (Next.js):** UI, server-side rendering for SEO pages (home, categories, photographer profiles), form handling, session-aware dashboards.
- **API/BFF layer:** Authenticated endpoints, input validation, authorization, orchestration of domain services.
- **Domain services (modules):**
  - `auth`: registration, login, sessions, password reset, verification.
  - `users`: roles, account settings, preferences.
  - `photographers`: profiles, categories, service areas, verification.
  - `portfolio`: upload orchestration, media metadata, ordering.
  - `catalog`: categories, packages, add-ons.
  - `search`: query composition, filters, ranking.
  - `booking`: availability checks, booking state machine, conflicts.
  - `messaging`: conversations, messages, read state.
  - `payments`: checkout sessions, webhooks, refunds, payout records.
  - `reviews`: eligibility, moderation, aggregates.
  - `notifications`: templates, dispatch, delivery logs.
  - `admin`: moderation, reports, audit, settings.
- **PostgreSQL:** system of record for all transactional data.
- **Object storage (S3-compatible):** original and processed portfolio images.
- **Image processing pipeline:** resize, optimize, format conversion, metadata stripping.
- **Job queue/worker:** async jobs (email, webhook side effects, image transforms, reminders).
- **Search index:** MVP uses PostgreSQL full-text + indexed filters; optional OpenSearch/Meilisearch adapter if scale requires.

### 3.3 Key design decisions
- **Modular monolith first:** simpler deployment/debugging; enforce module boundaries via folder structure and service interfaces.
- **Server-side rendering for public discovery pages:** SEO and fast first load.
- **Event/audit log for critical transitions:** booking and payment state changes are append-only audited.
- **Idempotency everywhere money/bookings touch:** idempotency keys for checkout creation and webhook handlers.
- **Optimistic concurrency / DB constraints for double-booking prevention.**

---

## 4. Recommended Tech Stack

| Layer | Recommendation | Rationale |
|---|---|---|
| Frontend | Next.js (React, TypeScript), App Router | SSR/SEO for marketplace pages, single codebase for UI + BFF, strong ecosystem |
| Styling/UI | Tailwind CSS + accessible component primitives (Radix/shadcn) | Fast, consistent UI; accessible defaults |
| Forms/validation | React Hook Form + Zod | Reliable forms; shared schema validation client/server |
| Backend runtime | Node.js (TypeScript) within Next.js + service modules | Team velocity; shared types |
| API style | REST (JSON) + webhooks; internal service interfaces | Simple, cacheable, easy to debug; fits CRUD/marketplace flows |
| Database | PostgreSQL (managed, e.g. AWS RDS/Supabase/Neon) | Relational integrity, transactions, FTS, JSONB when needed |
| ORM/migrations | Prisma or Drizzle + SQL migrations | Type-safe data access; controlled migrations |
| Auth | Auth.js/NextAuth or custom session auth with secure cookies | Mature session handling; supports email/password; extensible |
| Object storage | S3-compatible (AWS S3 / Cloudflare R2) | Durable media storage, CDN-friendly |
| CDN/image delivery | CloudFront/Cloudflare + Next/Image or imgproxy | Responsive image optimization and caching |
| Search | PostgreSQL FTS + trigram/indexes (MVP); adapter for Meilisearch later | Low ops for MVP; clear upgrade path |
| Queue/jobs | BullMQ + Redis (or managed queue like SQS) | Background jobs, retries, scheduling |
| Payments | Stripe (Checkout/Payment Intents + Connect) | Marketplace payments, webhooks, refunds, payouts |
| Email | Resend/SendGrid/Postmark | Transactional email, templates, delivery tracking |
| SMS (optional) | Twilio | Verification/reminders where needed |
| Observability | OpenTelemetry + Sentry + structured logs (Pino) + metrics dashboard | Error tracing, performance monitoring |
| Analytics | PostHog/Segment + warehouse export (later) | Product events with privacy controls |
| CI/CD | GitHub Actions | Lint/test/build/migrate/deploy pipeline |
| Hosting | Vercel (web) + managed worker (Fly.io/Render/AWS) or all-in AWS | Fast MVP delivery; split worker if long-running jobs needed |

**Notes:**
- If the team prefers Python, an equivalent stack is FastAPI + PostgreSQL + Celery/RQ; the domain/API design in this document remains valid.
- Final stack must align with team expertise and hosting/compliance constraints.

---

## 5. Domain Model (Data Schema)

### 5.1 Core entities and key fields

#### `users`
- `id` (uuid, pk)
- `email` (unique, nullable if phone-only later)
- `phone` (unique, nullable)
- `password_hash` (nullable for SSO later)
- `role` (enum: `customer`, `photographer`, `admin`; or separate `user_roles` for multi-role)
- `status` (enum: `active`, `suspended`, `deleted`)
- `email_verified_at`, `phone_verified_at`
- `last_login_at`, `created_at`, `updated_at`

#### `customer_profiles`
- `user_id` (pk/fk users)
- `display_name`
- `avatar_url`
- `default_location`
- `preferences` (jsonb)

#### `photographer_profiles`
- `user_id` (pk/fk users)
- `display_name` / `studio_name`
- `slug` (unique, for public URL)
- `bio`
- `profile_image_url`
- `location_city`, `location_area`, `country`
- `service_radius_km` (nullable)
- `service_areas` (jsonb/normalized table)
- `specialties` (normalized join table)
- `years_experience` (nullable)
- `languages` (jsonb/array)
- `starting_price_amount`, `starting_price_currency`
- `response_time_minutes_avg` (nullable, computed)
- `verification_status` (enum: `unverified`, `pending`, `verified`, `rejected`)
- `is_published`, `published_at`
- `booking_policy`, `cancellation_policy`
- `created_at`, `updated_at`

#### `photography_categories`
- `id` (uuid, pk)
- `name`, `slug` (unique)
- `description`, `icon_url`, `cover_image_url`
- `sort_order`, `is_active`

#### `photographer_categories` (join)
- `photographer_id`, `category_id` (composite pk)

#### `portfolio_items`
- `id` (uuid, pk)
- `photographer_id` (fk)
- `category_id` (fk, nullable)
- `album_name` (nullable)
- `title` (nullable), `caption` (nullable)
- `original_key`, `display_key`, `thumb_key` (storage keys)
- `width`, `height`, `size_bytes`, `content_type`
- `sort_order`
- `is_cover`
- `moderation_status` (enum: `active`, `flagged`, `removed`)
- `created_at`, `updated_at`

#### `service_packages`
- `id` (uuid, pk)
- `photographer_id` (fk)
- `name`, `description`
- `price_amount`, `currency`
- `pricing_type` (enum: `fixed`, `from`, `quote_only`)
- `duration_minutes` (nullable)
- `included_images_count` (nullable)
- `delivery_method`, `delivery_time_days` (nullable)
- `inclusions` (jsonb array)
- `deposit_type` (enum: `none`, `percent`, `fixed`), `deposit_value`
- `is_active`, `sort_order`

#### `package_addons`
- `id` (uuid, pk)
- `package_id` (fk)
- `name`, `description`
- `price_amount`, `currency`
- `is_active`

#### `availability_rules` (MVP simple)
- `id` (uuid, pk)
- `photographer_id` (fk)
- `day_of_week` (nullable; for recurring)
- `start_time_local`, `end_time_local`
- `timezone`
- `is_available` (bool)

#### `availability_overrides`
- `id` (uuid, pk)
- `photographer_id` (fk)
- `date` (date)
- `start_time_local`, `end_time_local` (nullable for whole day)
- `status` (enum: `available`, `unavailable`, `booked_block`)
- `source` (enum: `manual`, `booking`)
- `booking_id` (nullable fk)

#### `bookings`
- `id` (uuid, pk)
- `booking_reference` (unique, human-readable)
- `customer_id` (fk users)
- `photographer_id` (fk users/photographer profile)
- `package_id` (fk, nullable for quote flow)
- `status` (enum: `draft`, `request_sent`, `awaiting_photographer_response`, `more_info_requested`, `accepted_awaiting_payment`, `confirmed`, `in_progress`, `completed`, `declined`, `cancelled`, `disputed`, `refunded`)
- `event_type`
- `start_at` (timestamptz), `end_at` (timestamptz)
- `timezone`
- `location_text`, `location_lat`, `location_lng` (nullable)
- `brief` (text)
- `people_count` (nullable)
- `subtotal_amount`, `addons_amount`, `platform_fee_amount`, `total_amount`, `currency`
- `deposit_amount`, `balance_amount`
- `payment_due_at` (nullable)
- `accepted_at`, `declined_at`, `confirmed_at`, `completed_at`, `cancelled_at`
- `cancellation_reason`, `decline_reason`
- `created_at`, `updated_at`

#### `booking_addons`
- `booking_id`, `addon_id`, `name_snapshot`, `price_snapshot`

#### `booking_status_history`
- `id` (uuid, pk)
- `booking_id` (fk)
- `from_status`, `to_status`
- `actor_user_id` (nullable for system)
- `reason` (nullable)
- `created_at`

#### `conversations`
- `id` (uuid, pk)
- `booking_id` (fk, nullable but preferred)
- `customer_id`, `photographer_id`
- `last_message_at`
- `created_at`

#### `messages`
- `id` (uuid, pk)
- `conversation_id` (fk)
- `sender_user_id` (fk)
- `body` (text)
- `message_type` (enum: `text`, `system`)
- `read_at` (nullable) / per-recipient read table if needed
- `created_at`

#### `payments`
- `id` (uuid, pk)
- `booking_id` (fk)
- `provider` (e.g. `stripe`)
- `provider_payment_intent_id` / `provider_checkout_session_id`
- `type` (enum: `deposit`, `balance`, `full`, `refund`)
- `amount`, `currency`
- `status` (enum: `pending`, `requires_action`, `succeeded`, `failed`, `refunded`, `partially_refunded`)
- `idempotency_key`
- `raw_provider_event_id` (latest)
- `created_at`, `updated_at`

#### `payouts`
- `id` (uuid, pk)
- `photographer_id` (fk)
- `booking_id` (fk, nullable)
- `provider_transfer_id`
- `amount`, `currency`
- `status` (enum: `pending`, `paid`, `failed`, `reversed`)
- `scheduled_for`, `paid_at`

#### `reviews`
- `id` (uuid, pk)
- `booking_id` (unique fk)
- `customer_id`, `photographer_id`
- `rating_overall` (1-5)
- `rating_professionalism`, `rating_communication`, `rating_quality`, `rating_punctuality` (nullable)
- `comment`
- `photographer_response`
- `status` (enum: `published`, `hidden`, `pending_moderation`)
- `created_at`, `updated_at`

#### `notifications`
- `id` (uuid, pk)
- `user_id` (fk)
- `type`
- `title`, `body`
- `data` (jsonb: bookingId, etc.)
- `channel` (enum: `in_app`, `email`, `sms`)
- `read_at`, `sent_at`

#### `verification_records`
- `id` (uuid, pk)
- `photographer_id` (fk)
- `type` (enum: `identity`, `business`, `phone`, `email`)
- `status` (enum: `pending`, `approved`, `rejected`)
- `provider_reference` (nullable)
- `submitted_at`, `reviewed_by_admin_id`, `reviewed_at`, `notes`

#### `reports`
- `id` (uuid, pk)
- `reporter_user_id`
- `target_type` (enum: `profile`, `portfolio_item`, `review`, `message`, `user`)
- `target_id`
- `reason`, `details`
- `status` (enum: `open`, `investigating`, `resolved`, `dismissed`)
- `resolved_by_admin_id`, `resolved_at`

#### `audit_logs`
- `id` (uuid, pk)
- `actor_user_id` (nullable/system)
- `action` (e.g. `booking.status_changed`, `user.suspended`)
- `target_type`, `target_id`
- `metadata` (jsonb)
- `created_at`

### 5.2 Indexing and constraints (minimum)
- Unique: `users.email`, `users.phone`, `photographer_profiles.slug`, `bookings.booking_reference`, `reviews.booking_id`, payment provider IDs.
- FK indexes on all foreign keys.
- Search indexes: `photographer_profiles(location_city)`, `service_packages(price_amount)`, GIN/full-text on profile name/bio/specialties, trigram for name search.
- Booking conflict guard: transactional check + exclusion constraint or lock strategy for confirmed bookings per photographer/time range (see Section 7.2).
- Soft-delete where appropriate (`users`, profiles) with PII erasure workflow support.

---

## 6. API Design

### 6.1 Conventions
- Base path: `/api/v1` (or Next.js route handlers under `/app/api/*` for BFF).
- JSON request/response; UTF-8; timestamps ISO-8601 UTC.
- Auth: HTTP-only secure session cookie (CSRF protection for state-changing requests) or bearer tokens for future mobile clients.
- Authorization: role/ownership checks in service layer; never trust client role claims.
- Pagination: cursor-based (`?cursor=&limit=`) for lists; default limit 20, max 100.
- Errors: consistent envelope:

```json
{
  "error": {
    "code": "BOOKING_CONFLICT",
    "message": "The selected time is no longer available.",
    "details": []
  }
}
```

- Idempotency: `Idempotency-Key` header for booking submission and payment-related create endpoints.
- Rate limits: stricter on auth, messaging, booking creation, and upload endpoints.

### 6.2 Endpoint groups (MVP)

#### Auth & account
- `POST /auth/register` (role, email, password, name)
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/password/forgot`
- `POST /auth/password/reset`
- `POST /auth/verify-email`
- `GET /me`
- `PATCH /me`
- `PATCH /me/notification-preferences`
- `DELETE /me` (account deletion request)

#### Public discovery
- `GET /categories`
- `GET /photographers` (search/list)
  - query: `q, category, location, date, minPrice, maxPrice, rating, verified, instantBook, sort, cursor, limit`
- `GET /photographers/:slug` (public profile + packages + portfolio summary + reviews summary)
- `GET /photographers/:slug/portfolio`
- `GET /photographers/:slug/reviews`
- `GET /photographers/:slug/availability?from=&to=`

#### Photographer profile & portfolio (photographer owner)
- `POST /photographer/profile` (create/onboard)
- `PATCH /photographer/profile`
- `POST /photographer/profile/publish`
- `GET /photographer/profile/preview`
- `POST /photographer/portfolio` (create metadata after upload)
- `PATCH /photographer/portfolio/:id`
- `DELETE /photographer/portfolio/:id`
- `POST /photographer/portfolio/reorder`
- `POST /uploads/presign` (returns signed upload URL + constraints)

#### Packages
- `GET /photographer/packages`
- `POST /photographer/packages`
- `PATCH /photographer/packages/:id`
- `DELETE /photographer/packages/:id` (soft-disable if referenced by bookings)
- `POST /photographer/packages/:id/addons`
- `PATCH /photographer/addons/:id`
- `DELETE /photographer/addons/:id`

#### Availability
- `GET /photographer/availability`
- `PUT /photographer/availability/rules`
- `POST /photographer/availability/overrides`
- `DELETE /photographer/availability/overrides/:id`

#### Bookings
- `POST /bookings` (create request; idempotent)
- `GET /bookings` (role-scoped list; filters: status, upcoming/past)
- `GET /bookings/:id`
- `POST /bookings/:id/accept`
- `POST /bookings/:id/decline`
- `POST /bookings/:id/request-info`
- `POST /bookings/:id/cancel`
- `POST /bookings/:id/complete` (photographer/admin per rules)
- `POST /bookings/:id/dispute`

#### Messaging
- `GET /conversations`
- `GET /conversations/:id/messages?cursor=`
- `POST /conversations/:id/messages`
- `POST /conversations/:id/read`

#### Payments
- `POST /bookings/:id/checkout` (creates provider checkout/payment intent)
- `GET /bookings/:id/payments`
- `POST /payments/webhooks/:provider` (public, signature-verified)
- `POST /admin/payments/:id/refund` (admin; policy-gated)

#### Reviews
- `POST /bookings/:id/review`
- `POST /reviews/:id/respond` (photographer)
- `POST /reviews/:id/report`

#### Notifications
- `GET /notifications`
- `POST /notifications/:id/read`
- `POST /notifications/read-all`

#### Admin
- `GET /admin/users`
- `PATCH /admin/users/:id/status`
- `GET /admin/verifications`
- `POST /admin/verifications/:id/approve`
- `POST /admin/verifications/:id/reject`
- `GET /admin/reports`
- `PATCH /admin/reports/:id`
- `GET /admin/bookings`
- `GET /admin/payments`
- `GET /admin/categories` / `POST` / `PATCH`
- `GET /admin/audit-logs`
- `GET /admin/metrics/summary`

### 6.3 Critical API behaviors

**Booking creation (`POST /bookings`)**
- Validates package ownership, date/time, required fields, and policy acceptance.
- Recomputes price server-side from package/add-ons (never trust client totals).
- Checks availability/conflicts in a DB transaction.
- Creates booking + status history (`request_sent`) atomically.
- Emits notification jobs for photographer and customer.

**Accept booking (`POST /bookings/:id/accept`)**
- Allowed only for booking photographer when status is `request_sent` or `more_info_requested`.
- Transaction: re-check conflicts; mark accepted; create/refresh availability override block; set payment due deadline.
- If package requires no upfront payment (rare), transition to `confirmed` per configured rule.

**Webhook handling (`POST /payments/webhooks/:provider`)**
- Verify signature.
- Store event (dedupe by provider event ID).
- Resolve booking/payment by provider reference.
- Apply transition idempotently (`accepted_awaiting_payment` -> `confirmed` on successful deposit/full payment).
- Record audit log and enqueue notifications.

---

## 7. Core Workflows

### 7.1 Photographer onboarding
1. User registers as photographer (email verified).
2. Creates profile draft (basic info, location, specialties).
3. Uploads portfolio images via presigned URL -> completes upload -> creates portfolio metadata records.
4. Creates at least one active package (or quote-only listing).
5. Sets availability rules/overrides.
6. Publishes profile (validation gate: minimum required fields, at least 1 image, at least 1 package/category, policy acceptance).
7. Optional verification submission enters admin review queue.

**Validation gate (publish):** display name, location, category, bio, contact-verified account, portfolio image count >= 1, package or quote-enabled flag, cancellation policy.

### 7.2 Booking request and confirmation
1. Customer selects package/date/time and submits booking request.
2. Server validates and stores `request_sent` booking.
3. Photographer reviews: accept / decline / request info.
4. On accept: server revalidates availability and creates a tentative/confirmed block.
5. Customer pays deposit/full amount via provider-hosted flow.
6. Webhook confirms payment -> booking becomes `confirmed`.
7. Both parties receive confirmation notifications; booking appears in dashboards.
8. After session, photographer marks complete (or auto-complete policy later); customer gets review prompt.

**Double-booking prevention (MVP):**
- Store booking times as UTC `tstzrange`.
- On accept/confirm transaction, acquire advisory lock per photographer (or `SELECT ... FOR UPDATE` on photographer row) and verify no overlapping booking in blocking statuses (`accepted_awaiting_payment`, `confirmed`, `in_progress`).
- Optional DB exclusion constraint using btree_gist on `(photographer_id, booking_range)` for blocking statuses (via partial constraint strategy/materialized status handling) for defense in depth.

### 7.3 Messaging
- Conversation created on first booking-related message (or at booking request).
- Only booking participants (and authorized admins for moderation) can access.
- Messages stored as plain text (sanitized/escaped on render).
- Unread count derived from `read_at` / last-read cursor.
- Notification job on new message (with user preference checks).

### 7.4 Payments, refunds, payouts
- **Pricing source of truth:** server-side package/add-on snapshots on booking.
- **Checkout:** create provider session/intent with booking metadata (`booking_id`, `payment_type`).
- **State model:** payment `pending` -> `succeeded/failed`; booking moves only on verified webhook or verified server confirmation.
- **Refunds:** admin-initiated via provider API; record refund payment row; update booking status per policy (`cancelled`/`refunded`).
- **Payouts (MVP):** record payout status from provider/Connect events; if direct payouts are not used at launch, track "platform-collected / manual payout" status explicitly in admin.

### 7.5 Reviews
- Eligibility: booking status `completed`, reviewer is booking customer, one review per booking.
- Submission window configurable (e.g. 90 days after completion).
- Published immediately unless flagged by moderation rules (MVP: publish then allow report/moderation).

---

## 8. Integrations

| Integration | Purpose | MVP usage | Notes |
|---|---|---|---|
| Payment provider (Stripe recommended) | Checkout, payment status, refunds, payouts | Required | Use hosted/payment elements + webhooks; verify signatures; idempotent handlers |
| Transactional email (Resend/SendGrid/Postmark) | Verification, booking/payment notifications | Required | Template versioning; delivery logs/webhooks |
| Object storage (S3/R2) | Portfolio image storage | Required | Private bucket; signed uploads; public CDN read |
| Image CDN/transform (CloudFront/Next Image/imgproxy) | Responsive optimized delivery | Required | AVIF/WebP, size limits, cache headers |
| SMS (Twilio) | Phone verification/reminders | Optional | Consent + opt-out handling |
| Maps/geocoding (Google Maps/Mapbox) | Location autocomplete, distance later | Optional in MVP | Can start with plain text location + city list |
| Error tracking (Sentry) | Runtime errors | Required | PII scrubbing |
| Analytics (PostHog) | Product events/funnels | Recommended | Consent-aware; no sensitive payloads |

### Integration reliability requirements
- All inbound webhooks: signature verification, replay protection/dedupe, async processing with retries.
- Outbound provider calls: timeouts, retries with backoff for safe operations, circuit-breaker/logging.
- Provider credentials in secret manager; rotateable.

---

## 9. Security, Privacy, and Compliance

### 9.1 Authentication and authorization
- Password hashing: Argon2id (preferred) or bcrypt with strong parameters.
- Sessions: HTTP-only, Secure, SameSite cookies; rotation on login; logout invalidation.
- CSRF protection for cookie-authenticated mutations.
- RBAC:
  - `customer`: manage own bookings/messages/reviews/profile.
  - `photographer`: manage own profile/portfolio/packages/availability and own bookings.
  - `admin`: moderation/operations per permission.
- Object-level authorization checks on every booking/message/payment/profile-private resource.

### 9.2 Data protection
- TLS everywhere (HSTS in production).
- Encryption at rest for DB/storage (managed provider).
- Secrets in environment/secret manager; no secrets in repo.
- PII minimization: store only required personal/contact info.
- File uploads: MIME/type validation, size limits, random object keys, malware scanning hook (Phase 2 if not available), strip EXIF metadata on processed images.
- Never store raw card numbers; store only provider tokens/IDs and non-sensitive metadata.
- Do not expose internal IDs unnecessarily in public URLs (use slugs for profiles, opaque references where useful).

### 9.3 Application security controls
- Input validation with shared Zod schemas server-side (client-side for UX only).
- Output encoding/escaping by default (React) and strict sanitization for any rich text (not planned in MVP).
- Rate limiting:
  - login/register/password reset: tight per IP/account.
  - message send and booking create: per user.
  - uploads: per user/day.
- Audit logs for admin actions and booking/payment status changes.
- Admin 2FA recommended (can be Phase 1.1 hardening).

### 9.4 Privacy and compliance
- Privacy policy, terms, and booking/cancellation policy consent capture (timestamped).
- Data subject actions: export and delete/anonymize request workflow.
- Retention policy for messages, logs, and inactive accounts (define before launch).
- Cookie/analytics consent banner where required.
- Payment compliance delegated to PCI-compliant provider (SAQ-A scope target).

---

## 10. Performance and Scalability

### 10.1 Performance budgets (initial)
- Public pages (home/search/profile) LCP < 2.5s on mid-tier mobile 4G (p75).
- INP < 200ms (p75) on key interactions.
- Search API response < 500ms (p95) for typical filters in launch market.
- Booking creation/accept API < 800ms (p95) excluding external payment redirect.

### 10.2 Performance tactics
- Next.js SSR/ISR for public profile and category pages; cache revalidation on profile/package updates.
- Responsive images (`srcset`/sizes), AVIF/WebP, lazy loading, dominant-color placeholders.
- CDN caching for static assets and processed images.
- DB indexes for search/filter fields and booking lookups.
- Avoid N+1 queries (query batching/joins).
- Paginate all lists (bookings, messages, notifications, admin tables).

### 10.3 Scalability path
- MVP: single app + managed Postgres + object storage + queue worker.
- Scale read-heavy discovery via cached SSR pages and read replicas (later).
- Move search to dedicated engine when Postgres FTS becomes limiting.
- Extract worker-heavy or domain-specific modules (notifications/payments/media) only when needed.

---

## 11. Observability and Operations

### 11.1 Logging and monitoring
- Structured JSON logs with request ID, user ID (when safe), booking ID/payment ID context.
- Error tracking (Sentry) for frontend and backend.
- Metrics:
  - API latency/error rates (by route)
  - booking funnel events
  - webhook processing success/failure/retry counts
  - queue depth and job failures
  - email delivery failures
  - image upload/processing failures

### 11.2 Alerts (minimum)
- Payment webhook failure rate above threshold.
- Checkout success drop / payment failure spike.
- API 5xx rate spike.
- DB CPU/storage/connection saturation.
- Job queue backlog growth.
- Disk/object storage or image processing errors.

### 11.3 Operational runbooks
- Webhook replay/reprocessing procedure.
- Refund and dispute handling procedure.
- Booking stuck in inconsistent state recovery (with audit trail).
- Account suspension and content takedown procedure.
- Backup restore drill.

### 11.4 Backups and recovery
- Automated daily Postgres backups + PITR (provider-managed).
- Object storage versioning/lifecycle policy.
- RPO target: <= 24h for MVP (prefer lower with PITR). RTO target: < 4h.

---

## 12. Testing Strategy

### 12.1 Automated tests
- **Unit tests:** pricing calculations, booking state machine, policy checks, validators.
- **Integration tests:** API + DB (authz, booking conflicts, idempotency, webhook handlers).
- **E2E tests (Playwright):** critical user journeys.
- **Contract tests:** payment/webhook payload handling (fixture-based).
- **Accessibility checks:** automated axe scans on key pages + manual keyboard/screen-reader pass.

### 12.2 Critical test scenarios
- Customer search -> profile -> booking request -> accept -> pay -> confirmed.
- Photographer onboarding to published profile.
- Double-booking attempt on same slot.
- Payment success, failure, delayed webhook, duplicate webhook replay.
- Refund updates booking/payment state correctly.
- Unauthorized access blocked (customer cannot access another user's booking/messages).
- Image upload validation (type/size) and gallery rendering.
- Responsive layout checks (mobile/tablet/desktop).

### 12.3 Release gates
- All unit/integration/E2E suites pass in CI.
- No P0/P1 security issues open.
- Manual smoke test on staging with production-like config.
- Webhook and payment flows verified in provider test mode.
- Backup/restore verified at least once before launch.

---

## 13. Deployment and Environments

### 13.1 Environments
- **Local:** developer machines with Dockerized Postgres/Redis and provider test keys.
- **Staging:** production-like environment, test payment mode, seeded demo data.
- **Production:** restricted access, monitoring/alerts enabled.

### 13.2 CI/CD pipeline
1. PR: lint, typecheck, unit/integration tests.
2. Main merge: build, migration dry-run/check, E2E on staging.
3. Deploy staging automatically.
4. Manual approval/promote to production.
5. Run DB migrations before/with backward-compatible app rollout.
6. Post-deploy smoke checks (health, login, search, booking create, webhook endpoint).

### 13.3 Configuration
- Environment variables/secrets for DB, storage, payment, email, auth secrets.
- Feature flags for: instant booking, SMS notifications, map search, new ranking.
- Per-environment provider keys (never share test/prod secrets).

### 13.4 Data migration and seeding
- Versioned migrations only; no manual schema edits.
- Seed scripts for categories, admin user, demo photographers/listings in staging.

---

## 14. MVP Delivery Plan (Technical Milestones)

### Milestone 0 — Foundations (1-2 weeks)
- Repo setup, CI, lint/type/test tooling.
- DB schema/migrations baseline.
- Auth, roles, session handling, base layout/design system.
- Environments and secret management.

**Exit criteria:** user can register/login; CI green; staging deploy works.

### Milestone 1 — Discovery & Profiles (2-3 weeks)
- Photographer profile/onboarding.
- Portfolio upload/storage/image optimization.
- Packages/add-ons CRUD.
- Public profile pages, categories, search/filter/sort.

**Exit criteria:** photographer can publish profile; customer can discover and view profile.

### Milestone 2 — Booking & Messaging (2-3 weeks)
- Availability model and booking request flow.
- Booking status machine + history + dashboards.
- Conversation/messages + in-app notifications.
- Email notifications for key events.

**Exit criteria:** end-to-end request/accept/decline/message flow works.

### Milestone 3 — Payments, Reviews, Admin (2-3 weeks)
- Payment checkout + webhook handling + status sync.
- Cancellation/refund flows (MVP rules).
- Reviews/ratings and moderation basics.
- Admin dashboard for users, verification, reports, bookings/payments.

**Exit criteria:** confirmed paid booking flow works in test mode; admin can moderate.

### Milestone 4 — Hardening & Launch (1-2 weeks)
- Security/accessibility/performance pass.
- E2E coverage for critical flows.
- Monitoring/alerts/runbooks.
- Pilot launch with controlled users.

**Exit criteria:** MVP acceptance criteria met (Section 16).

---

## 15. Risks and Open Decisions

### Key risks
| Risk | Impact | Mitigation |
|---|---|---|
| Payment/webhook inconsistency | Incorrect booking/payment states | Idempotent webhooks, state machine guards, audit logs, reconciliation job |
| Double bookings | Trust/safety failure | Transactional availability checks + DB constraints + conflict tests |
| Poor image performance | Bad discovery UX, low conversion | CDN, responsive formats, lazy loading, upload limits |
| Marketplace trust/safety abuse | Fraud, spam, unsafe content | Verification, reporting, moderation tools, rate limits |
| Scope creep (instant book, maps, chat attachments) | Delayed MVP | Strict MVP boundary and feature flags |
| Policy/legal ambiguity (fees/refunds/payouts) | Launch blockers | Finalize policies before payment integration |

### Open decisions (must finalize before implementation)
1. Launch geography, currency, tax display rules.
2. Payment provider and payout model (platform-collected vs Connect split).
3. Deposit/full/balance rules and who collects balance.
4. Booking model at launch (request-only vs optional instant book).
5. Verification requirements for photographers.
6. Commission/service fee structure and disclosure.
7. Cancellation/refund/no-show/dispute policy.
8. Location model (city/area/radius/map).
9. Messaging content policy and attachment support timeline.
10. Data retention and account deletion/legal compliance requirements.

---

## 16. Technical Acceptance Criteria (MVP)

The MVP is technically ready when:

1. **Auth/RBAC:** users can register/login/reset password; role-based access blocks unauthorized resource access.
2. **Profiles:** photographers can create, preview, publish, and edit profiles; public profile pages render SEO-friendly content.
3. **Portfolio:** image upload (type/size validated), processing, ordering, cover selection, and deletion work reliably.
4. **Search:** customers can search/filter/sort photographers and get paginated results.
5. **Booking state machine:** all status transitions are validated, timestamped, and audited; invalid transitions are rejected.
6. **No double-confirm:** conflicting confirmed bookings are prevented under concurrent requests.
7. **Payments:** checkout works in test mode; success/failure/webhook retry produce consistent booking/payment records.
8. **Messaging:** only participants can read/send booking conversation messages; notifications are generated.
9. **Reviews:** only eligible completed bookings can be reviewed once; aggregates update correctly.
10. **Admin:** admins can review verification, manage reports, inspect bookings/payments, and actions are audit-logged.
11. **Non-functional:** key pages meet performance budgets on staging; accessibility checks pass for core flows; backups and monitoring are configured.
12. **Operational readiness:** staging-to-production deployment runbook exists; rollback and webhook replay procedures documented.

---

## 17. Implementation Notes (Recommended Defaults)

- Use a **single PostgreSQL database** as the source of truth; avoid premature microservices.
- Model booking/payment transitions as explicit state machines in code with DB-enforced invariants.
- Store **price snapshots** on bookings to preserve historical accuracy when packages change.
- Use **signed direct-to-storage uploads** to keep large files off app servers.
- Prefer **provider-hosted payment UI** initially to reduce PCI/compliance burden.
- Keep admin tools minimal but auditable; moderation quality matters more than analytics polish in MVP.
- Add feature flags for risky/undecided capabilities (instant booking, SMS, map radius).

This technical PRD should be reviewed alongside the product PRD and converted into implementation tickets (epics -> stories -> tasks) with owner, estimate, and dependency mapping before development starts.
