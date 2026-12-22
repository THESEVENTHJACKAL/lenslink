# LensLink Database Schema Documentation

- Generated: 2026-12-22
- Workspace: `C:\Users\LAPTOP\Projects\photographly`
- Schema file: `database/schema.sql`
- **Basis:** `technical_prd.md` Section 5 (Domain Model) and `photographer_booking_marketplace_prd.md`

## Source-of-truth notice (read first)

**The live Supabase database was not accessible**, so this document describes the **proposed schema in `database/schema.sql` derived from the project's PRD/Technical PRD**, not an export of the deployed Supabase database.

- No actual Supabase tables, columns, keys, constraints, indexes, RLS policies, functions, or triggers were read.
- **Nothing was executed against any database**; no existing structures were modified or deleted.
- Every table/relationship below corresponds to an entity defined in `technical_prd.md` §5.1 and implemented in `database/schema.sql` (design choices beyond the PRD are called out).
- To replace this with the **real** Supabase documentation, run the read-only introspection SQL at the end of this file and provide the results.

### What was checked in the workspace

- `.env.example` contains a local `DATABASE_URL` placeholder, but there is **no `.env` file**.
- No `supabase/` directory, SQL schema files, or migration files existed before `database/schema.sql` was created.
- No Supabase environment variables were present (checked process/user/machine for `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL`, `DATABASE_URL`, `POSTGRES_URL`, `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF`).
- No `@supabase/*` dependency or Supabase client usage in `package.json` or `src/`.
- `supabase` CLI is not available on PATH.

**No secrets were requested or exposed.** Never provide a Supabase service role key in chat.

---

## 1. Existing tables

### Live Supabase database: not accessible

No tables could be enumerated from the actual database.

### Tables defined in the PRD-derived `database/schema.sql` (22 tables, all in `public`)

| # | Table | Purpose (PRD entity) |
|---|---|---|
| 1 | `public.users` | Accounts, roles, status, verification timestamps |
| 2 | `public.customer_profiles` | Customer-specific profile fields |
| 3 | `public.photographer_profiles` | Public/private photographer profile, location, pricing, verification, publish state |
| 4 | `public.photography_categories` | Category catalog |
| 5 | `public.photographer_categories` | Join: photographers ↔ categories (models PRD "specialties (normalized join table)") |
| 6 | `public.portfolio_items` | Portfolio media metadata and storage keys |
| 7 | `public.service_packages` | Photographer service packages |
| 8 | `public.package_addons` | Add-ons belonging to a package |
| 9 | `public.availability_rules` | Recurring/general availability windows |
| 10 | `public.availability_overrides` | Date-specific availability, including booking-generated blocks |
| 11 | `public.bookings` | Booking requests and lifecycle |
| 12 | `public.booking_addons` | Add-ons snapshotted onto a booking |
| 13 | `public.booking_status_history` | Append-only booking status transitions |
| 14 | `public.conversations` | Customer ↔ photographer conversations (optionally tied to a booking) |
| 15 | `public.messages` | Messages in a conversation |
| 16 | `public.payments` | Payment attempts/intents, idempotency, provider IDs |
| 17 | `public.payouts` | Photographer payout records |
| 18 | `public.reviews` | One review per booking, with ratings and response |
| 19 | `public.notifications` | In-app/email/SMS notification records |
| 20 | `public.verification_records` | Identity/business/phone/email verification submissions |
| 21 | `public.reports` | Moderation reports |
| 22 | `public.audit_logs` | Append-only operational audit trail |

---

## 2. Columns and data types (PRD-derived `database/schema.sql`)

Common conventions: `id uuid primary key default gen_random_uuid()`; timestamps `timestamptz not null default now()`; monetary amounts `numeric(12,2)`; currency `char(3)`; JSON payloads `jsonb`.

### `public.users`
| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | PK, `default gen_random_uuid()` |
| `email` | `citext` | Unique, nullable |
| `phone` | `text` | Unique, nullable |
| `password_hash` | `text` | Nullable for SSO / Supabase Auth mapping |
| `role` | `user_role` | `not null default 'customer'` (`customer`, `photographer`, `admin`) |
| `status` | `user_status` | `not null default 'active'` (`active`, `suspended`, `deleted`) |
| `email_verified_at`, `phone_verified_at`, `last_login_at` | `timestamptz` | Nullable |
| `created_at`, `updated_at` | `timestamptz` | `not null default now()` |

Check: `users_contact_check` — `email is not null or phone is not null`.

### `public.customer_profiles`
| Column | Type | Notes |
|---|---|---|
| `user_id` | `uuid` | PK + FK → `users(id)` |
| `display_name`, `avatar_url`, `default_location` | `text` | Nullable |
| `preferences` | `jsonb` | `not null default '{}'::jsonb` |
| `created_at`, `updated_at` | `timestamptz` | `not null default now()` |

### `public.photographer_profiles`
| Column | Type | Notes |
|---|---|---|
| `user_id` | `uuid` | PK + FK → `users(id)` |
| `display_name`, `studio_name`, `slug`, `bio`, `profile_image_url` | `text` | `slug` unique |
| `location_city`, `location_area`, `country` | `text` | Nullable |
| `service_radius_km` | `numeric(6,2)` | Nullable, ≥ 0 |
| `service_areas` | `jsonb` | `not null default '[]'::jsonb` |
| `years_experience` | `integer` | Nullable, ≥ 0 |
| `languages` | `text[]` | `not null default '{}'` |
| `starting_price_amount` | `numeric(12,2)` | Nullable, ≥ 0 |
| `starting_price_currency` | `char(3)` | Nullable |
| `response_time_minutes_avg` | `integer` | Nullable (computed) |
| `verification_status` | `verification_status` | `not null default 'unverified'` |
| `is_published` | `boolean` | `not null default false` |
| `published_at` | `timestamptz` | Nullable |
| `booking_policy`, `cancellation_policy` | `text` | Nullable |
| `created_at`, `updated_at` | `timestamptz` | `not null default now()` |

### `public.photography_categories`
`id uuid` PK; `name text not null`; `slug text not null unique`; `description text`; `icon_url text`; `cover_image_url text`; `sort_order integer not null default 0`; `is_active boolean not null default true`; `created_at`, `updated_at timestamptz`.

### `public.photographer_categories`
`photographer_id uuid not null`, `category_id uuid not null`, `created_at timestamptz`. Composite PK `(photographer_id, category_id)`.

### `public.portfolio_items`
`id uuid` PK; `photographer_id uuid not null`; `category_id uuid` nullable; `album_name`, `title`, `caption` `text`; `original_key text not null`; `display_key`, `thumb_key` `text`; `width`, `height` `integer`; `size_bytes bigint`; `content_type text`; `sort_order integer not null default 0`; `is_cover boolean not null default false`; `moderation_status portfolio_moderation_status not null default 'active'`; `created_at`, `updated_at timestamptz`.
Checks: positive dimensions; non-negative `size_bytes`.

### `public.service_packages`
`id uuid` PK; `photographer_id uuid not null`; `name text not null`; `description text`; `price_amount numeric(12,2) not null default 0`; `currency char(3) not null`; `pricing_type package_pricing_type not null default 'fixed'`; `duration_minutes integer`; `included_images_count integer`; `delivery_method text`; `delivery_time_days integer`; `inclusions jsonb not null default '[]'::jsonb`; `deposit_type deposit_type not null default 'none'`; `deposit_value numeric(12,2)`; `is_active boolean not null default true`; `sort_order integer not null default 0`; `created_at`, `updated_at timestamptz`.
Checks: non-negative price/duration/image count/delivery days; `deposit_value` consistent with `deposit_type` (percent must be in `(0, 100]`).

### `public.package_addons`
`id uuid` PK; `package_id uuid not null`; `name text not null`; `description text`; `price_amount numeric(12,2) not null default 0`; `currency char(3) not null`; `is_active boolean not null default true`; `created_at`, `updated_at timestamptz`. Check: `price_amount >= 0`.

### `public.availability_rules`
`id uuid` PK; `photographer_id uuid not null`; `day_of_week smallint` (0–6 nullable); `start_time_local`, `end_time_local time not null`; `timezone text not null default 'UTC'`; `is_available boolean not null default true`; `created_at`, `updated_at timestamptz`. Check: `end_time_local > start_time_local`.

### `public.availability_overrides`
`id uuid` PK; `photographer_id uuid not null`; `date date not null`; `start_time_local`, `end_time_local time`; `status availability_override_status not null`; `source availability_source not null default 'manual'`; `booking_id uuid` nullable; `created_at`, `updated_at timestamptz`. Check: both time bounds null (whole day) or both set with `end > start`.

### `public.bookings`
`id uuid` PK; `booking_reference text not null unique` (human-readable, app-generated); `customer_id uuid not null`; `photographer_id uuid not null`; `package_id uuid` nullable; `status booking_status not null default 'request_sent'`; `event_type text`; `start_at`, `end_at timestamptz not null`; `timezone text not null default 'UTC'`; `location_text text`; `location_lat`, `location_lng double precision`; `brief text`; `people_count integer`; `subtotal_amount`, `addons_amount`, `platform_fee_amount`, `total_amount`, `deposit_amount`, `balance_amount numeric(12,2) not null default 0`; `currency char(3) not null`; `payment_due_at`, `accepted_at`, `declined_at`, `confirmed_at`, `completed_at`, `cancelled_at timestamptz`; `cancellation_reason`, `decline_reason text`; `created_at`, `updated_at timestamptz`.
Checks: `end_at > start_at`; non-negative amounts; valid lat/lng ranges; `people_count > 0` when set.

### `public.booking_addons`
`id uuid` PK; `booking_id uuid not null`; `addon_id uuid` nullable; `name_snapshot text not null`; `price_snapshot numeric(12,2) not null default 0`; `currency char(3) not null`; `created_at timestamptz`. Check: `price_snapshot >= 0`.

### `public.booking_status_history`
`id uuid` PK; `booking_id uuid not null`; `from_status booking_status`; `to_status booking_status not null`; `actor_user_id uuid` nullable (system); `reason text`; `created_at timestamptz`.

### `public.conversations`
`id uuid` PK; `booking_id uuid` nullable; `customer_id uuid not null`; `photographer_id uuid not null`; `last_message_at`, `created_at`, `updated_at timestamptz`. Check: `customer_id <> photographer_id`.

### `public.messages`
`id uuid` PK; `conversation_id uuid not null`; `sender_user_id uuid not null`; `body text not null`; `message_type message_type not null default 'text'`; `read_at timestamptz`; `created_at timestamptz`. Check: trimmed `body` non-empty.

### `public.payments`
`id uuid` PK; `booking_id uuid not null`; `provider payment_provider not null default 'stripe'`; `provider_payment_intent_id`, `provider_checkout_session_id` `text`; `type payment_type not null`; `amount numeric(12,2) not null`; `currency char(3) not null`; `status payment_status not null default 'pending'`; `idempotency_key`, `raw_provider_event_id` `text`; `created_at`, `updated_at timestamptz`. Check: `amount >= 0`.

### `public.payouts`
`id uuid` PK; `photographer_id uuid not null`; `booking_id uuid` nullable; `provider_transfer_id text`; `amount numeric(12,2) not null`; `currency char(3) not null`; `status payout_status not null default 'pending'`; `scheduled_for`, `paid_at`, `created_at`, `updated_at timestamptz`. Check: `amount >= 0`.

### `public.reviews`
`id uuid` PK; `booking_id uuid not null unique`; `customer_id uuid not null`; `photographer_id uuid not null`; `rating_overall smallint not null`; `rating_professionalism`, `rating_communication`, `rating_quality`, `rating_punctuality smallint`; `comment`, `photographer_response text`; `status review_status not null default 'published'`; `created_at`, `updated_at timestamptz`. Checks: all ratings in `1..5` when set.

### `public.notifications`
`id uuid` PK; `user_id uuid not null`; `type text not null`; `title text not null`; `body text`; `data jsonb not null default '{}'::jsonb`; `channel notification_channel not null default 'in_app'`; `read_at`, `sent_at`, `created_at timestamptz`.

### `public.verification_records`
`id uuid` PK; `photographer_id uuid not null`; `type verification_record_type not null`; `status verification_record_status not null default 'pending'`; `provider_reference text`; `submitted_at timestamptz not null default now()`; `reviewed_by_admin_id uuid`; `reviewed_at timestamptz`; `notes text`; `created_at`, `updated_at timestamptz`.

### `public.reports`
`id uuid` PK; `reporter_user_id uuid`; `target_type report_target_type not null`; `target_id uuid not null`; `reason text not null`; `details text`; `status report_status not null default 'open'`; `resolved_by_admin_id uuid`; `resolved_at`, `created_at`, `updated_at timestamptz`.

### `public.audit_logs`
`id uuid` PK; `actor_user_id uuid`; `action text not null`; `target_type text not null`; `target_id uuid`; `metadata jsonb not null default '{}'::jsonb`; `created_at timestamptz`.

### Enum types (20)
`user_role`, `user_status`, `verification_status`, `portfolio_moderation_status`, `package_pricing_type`, `deposit_type`, `availability_override_status`, `availability_source`, `booking_status`, `message_type`, `payment_provider`, `payment_type`, `payment_status`, `payout_status`, `review_status`, `notification_channel`, `verification_record_type`, `verification_record_status`, `report_target_type`, `report_status`.

---

## 3. Primary keys and foreign keys (PRD-derived `database/schema.sql`)

### Primary keys
Every table listed above has a `uuid` PK `id` except `customer_profiles` and `photographer_profiles` (`user_id` PK/FK) and `photographer_categories` (composite PK `(photographer_id, category_id)`).

### Foreign keys
| Table.Column | References | On delete |
|---|---|---|
| `customer_profiles.user_id` | `users.id` | `cascade` |
| `photographer_profiles.user_id` | `users.id` | `cascade` |
| `photographer_categories.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `photographer_categories.category_id` | `photography_categories.id` | `restrict` |
| `portfolio_items.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `portfolio_items.category_id` | `photography_categories.id` | `set null` |
| `service_packages.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `package_addons.package_id` | `service_packages.id` | `cascade` |
| `availability_rules.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `availability_overrides.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `availability_overrides.booking_id` | `bookings.id` | `set null` |
| `bookings.customer_id` | `users.id` | `restrict` |
| `bookings.photographer_id` | `photographer_profiles.user_id` | `restrict` |
| `bookings.package_id` | `service_packages.id` | `set null` |
| `booking_addons.booking_id` | `bookings.id` | `cascade` |
| `booking_addons.addon_id` | `package_addons.id` | `set null` |
| `booking_status_history.booking_id` | `bookings.id` | `cascade` |
| `booking_status_history.actor_user_id` | `users.id` | `set null` |
| `conversations.booking_id` | `bookings.id` | `set null` |
| `conversations.customer_id` | `users.id` | `restrict` |
| `conversations.photographer_id` | `photographer_profiles.user_id` | `restrict` |
| `messages.conversation_id` | `conversations.id` | `cascade` |
| `messages.sender_user_id` | `users.id` | `restrict` |
| `payments.booking_id` | `bookings.id` | `cascade` |
| `payouts.photographer_id` | `photographer_profiles.user_id` | `restrict` |
| `payouts.booking_id` | `bookings.id` | `set null` |
| `reviews.booking_id` | `bookings.id` (unique) | `cascade` |
| `reviews.customer_id` | `users.id` | `restrict` |
| `reviews.photographer_id` | `photographer_profiles.user_id` | `restrict` |
| `notifications.user_id` | `users.id` | `cascade` |
| `verification_records.photographer_id` | `photographer_profiles.user_id` | `cascade` |
| `verification_records.reviewed_by_admin_id` | `users.id` | `set null` |
| `reports.reporter_user_id` | `users.id` | `set null` |
| `reports.resolved_by_admin_id` | `users.id` | `set null` |
| `audit_logs.actor_user_id` | `users.id` | `set null` |

---

## 4. Relationships between tables (PRD-derived)

- **Users ↔ profiles (1:1):** `users` → `customer_profiles` or `photographer_profiles` on `user_id`. A user's role (`user_role`) determines which profile applies.
- **Photographers ↔ categories (M:N):** `photographer_categories` join table links `photographer_profiles` and `photography_categories` (models specialties).
- **Photographers → portfolio (1:N):** `portfolio_items.photographer_id`; optionally classified by `category_id`.
- **Photographers → packages → add-ons (1:N → 1:N):** `service_packages.photographer_id`, `package_addons.package_id`.
- **Photographers → availability (1:N):** `availability_rules` and `availability_overrides`; `availability_overrides.booking_id` optionally ties a block to a booking.
- **Customers/photographers → bookings (1:N each):** `bookings.customer_id` and `bookings.photographer_id`; `bookings.package_id` optional (quote flow).
- **Bookings → add-ons snapshot (1:N):** `booking_addons` preserves price/name at booking time.
- **Bookings → status history (1:N):** `booking_status_history` records each transition, with optional actor `users.id`.
- **Bookings → conversations → messages (0..1:N:1:N):** `conversations.booking_id` optional; `messages.conversation_id` required; sender is a `users.id`.
- **Bookings → payments / payouts / reviews:** `payments.booking_id` (many payments per booking: deposit/balance/refund), `payouts.booking_id` optional, `reviews.booking_id` **unique** (at most one review per booking).
- **Users → notifications (1:N)**; **photographers → verification_records (1:N)**; **reports → users** (reporter/resolver, nullable for deleted users); **audit_logs → users** (actor, nullable for system).

---

## 5. Unique constraints and indexes (PRD-derived `database/schema.sql`)

### Unique constraints / unique indexes
| Table | Unique key(s) |
|---|---|
| `users` | `email` (citext), `phone` |
| `photographer_profiles` | `slug` |
| `photography_categories` | `slug` |
| `photographer_categories` | `(photographer_id, category_id)` composite PK |
| `bookings` | `booking_reference` |
| `reviews` | `booking_id` |
| `payments` | partial unique indexes on `(provider, provider_payment_intent_id)`, `(provider, provider_checkout_session_id)`, `(provider, idempotency_key)` where not null |
| `payouts` | partial unique index on `provider_transfer_id` where not null |

### Indexes
- **FK / lookup indexes** on `users(role)`, `users(status)`; `photographer_profiles(location_city)`, `(verification_status)`, `(is_published)`; `photographer_categories(category_id)`; `portfolio_items(photographer_id)`, `(category_id)`; `service_packages(photographer_id)`, `(price_amount)`, `(is_active)`; `package_addons(package_id)`; `availability_rules(photographer_id)`; `availability_overrides(photographer_id, date)`, `(booking_id)`.
- **Booking indexes:** `bookings(customer_id)`, `(photographer_id)`, `(package_id)`, `(status)`, `(start_at)`, `(photographer_id, start_at, end_at)`; `booking_addons(booking_id)`, `(addon_id)`; `booking_status_history(booking_id)`, `(actor_user_id)`.
- **Messaging indexes:** `conversations(booking_id)`, `(customer_id)`, `(photographer_id)`; `messages(conversation_id)`, `(sender_user_id)`, `(created_at)`.
- **Payments/payouts/reviews indexes:** `payments(booking_id)`, `(status)`; `payouts(photographer_id)`, `(booking_id)`, `(status)`; `reviews(photographer_id)`, `(customer_id)`, `(status)`.
- **Ops indexes:** `notifications(user_id)`, `(read_at)`, `(created_at desc)`; `verification_records(photographer_id)`, `(status)`; `reports(reporter_user_id)`, `(target_type, target_id)`, `(status)`; `audit_logs(actor_user_id)`, `(target_type, target_id)`, `(created_at desc)`.
- **Search indexes:** GIN trigram (`pg_trgm`) on `coalesce(photographer_profiles.display_name, '')` and `coalesce(photographer_profiles.bio, '')`.
- **Commented-out (not applied):** GiST exclusion constraint `bookings_no_overlap` on `(photographer_id, tstzrange(start_at, end_at, '[)'))` for blocking statuses, pending validation of status semantics.

---

## 6. Row Level Security (RLS) policies

### Live Supabase database: not accessible
Actual `relrowsecurity` / `relforcerowsecurity` flags and `pg_policies` rows could **not** be read. **No live policies are documented here.**

### Proposed starting patterns (commented out in `database/schema.sql`, not applied)
- Enable RLS on all `public` tables.
- `users`: select/update own row (`id = auth.uid()`).
- `photographer_profiles`: public read of published profiles (`is_published = true`); owner read/update of own row (`user_id = auth.uid()`).
- `bookings`: participant read (`customer_id = auth.uid() or photographer_id = auth.uid()`).
- Admin access must be enforced through a trusted server role/function or carefully controlled admin-role claim checks; never trust client-supplied role claims.

---

## 7. Database functions and triggers (PRD-derived `database/schema.sql`)

### Function
| Function | Signature | Purpose |
|---|---|---|
| `public.set_updated_at()` | `() returns trigger`, `plpgsql` | Sets `new.updated_at = now()` before update |

### Triggers (16 `before update ... for each row execute function public.set_updated_at()`)
Tables: `users`, `customer_profiles`, `photographer_profiles`, `photography_categories`, `portfolio_items`, `service_packages`, `package_addons`, `availability_rules`, `availability_overrides`, `bookings`, `conversations`, `payments`, `payouts`, `reviews`, `verification_records`, `reports`.

Named `set_<table>_updated_at` (e.g. `set_bookings_updated_at`).

**Live functions/triggers on Supabase: not accessible.**

---

## 8. Missing or inconsistent database structures

### Live database assessment: cannot be performed
The actual Supabase database could not be inspected, so missing or inconsistent structures in the live project **cannot be confirmed**.

### Gaps / inconsistencies between the proposed `database/schema.sql` and project documents
1. **No live Supabase integration:** the Next.js app currently uses local mock data (`src/lib/mock-data.ts`) and demo-only flows; there is no Supabase client, env wiring, or migration history in the workspace.
2. **Auth model mismatch:** `technical_prd.md` §4 recommends Auth.js/custom session auth with a `users` table, while Supabase typically uses `auth.users`. The schema includes `public.users` with `password_hash`; to use Supabase Auth, decide whether to map `public.users.id` to `auth.users.id` (and drop in-app `password_hash`) or keep custom auth.
3. **RLS not enabled in `database/schema.sql`:** only commented example policies are included; applying RLS requires reviewing ownership/admin access rules before deployment.
4. **`specialties` modeling:** PRD lists `specialties (normalized join table)` separately from categories; this design models specialties via `photographer_categories`. If distinct specialties are required, add a dedicated `specialties` / `photographer_specialties` pair.
5. **Booking overlap protection is not enforced:** the GiST exclusion constraint is commented out, leaving double-booking prevention to application-level transactions/locks.
6. **No booking reference generator:** `bookings.booking_reference` is unique and required, but no DB default/function generates the human-readable value (expected from app layer).
7. **Per-recipient message read state:** `messages.read_at` only tracks a single read timestamp; PRD notes a per-recipient read table may be needed.
8. **Soft delete vs. FK `restrict`:** PRD calls for soft-delete on `users`/profiles with PII erasure workflow; `bookings`, `conversations`, `messages`, `reviews`, `payouts` use `on delete restrict`, so deletion requires an explicit soft-delete/PII process.
9. **Polymorphic `reports.target_id` / `audit_logs.target_id`:** no FK can enforce these generic references; application-layer validation is required.
10. **`.env.example` is not Supabase-shaped:** it contains a local `DATABASE_URL` placeholder and unrelated storage/payment/email keys, but no `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
11. **Extensions required:** `pgcrypto`, `citext`, `pg_trgm`, and (if enabling the exclusion constraint) `btree_gist` must be available on the Supabase project.

---

## Read-only SQL to inspect the actual Supabase database

Run in the Supabase SQL Editor (or a read-only DB session) and provide the results to regenerate both files from the real schema:

```sql
-- Tables
select table_schema, table_name, table_type
from information_schema.tables
where table_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by table_schema, table_name;

-- Columns
select table_schema, table_name, ordinal_position, column_name, data_type,
       udt_name, is_nullable, column_default, character_maximum_length,
       numeric_precision, numeric_scale
from information_schema.columns
where table_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by table_schema, table_name, ordinal_position;

-- Primary keys
select tc.table_schema, tc.table_name, kcu.column_name, tc.constraint_name
from information_schema.table_constraints tc
join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name and tc.table_schema = kcu.table_schema
where tc.constraint_type = 'PRIMARY KEY'
  and tc.table_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by tc.table_schema, tc.table_name, kcu.ordinal_position;

-- Foreign keys
select tc.table_schema, tc.table_name, kcu.column_name,
       ccu.table_schema as foreign_table_schema,
       ccu.table_name as foreign_table_name,
       ccu.column_name as foreign_column_name,
       tc.constraint_name, rc.update_rule, rc.delete_rule
from information_schema.table_constraints tc
join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name and tc.table_schema = kcu.table_schema
join information_schema.constraint_column_usage ccu
  on ccu.constraint_name = tc.constraint_name and ccu.table_schema = tc.table_schema
join information_schema.referential_constraints rc
  on rc.constraint_name = tc.constraint_name and rc.constraint_schema = tc.table_schema
where tc.constraint_type = 'FOREIGN KEY'
  and tc.table_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by tc.table_schema, tc.table_name, tc.constraint_name, kcu.ordinal_position;

-- Unique constraints
select tc.table_schema, tc.table_name, tc.constraint_name, kcu.column_name
from information_schema.table_constraints tc
join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name and tc.table_schema = kcu.table_schema
where tc.constraint_type = 'UNIQUE'
  and tc.table_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by tc.table_schema, tc.table_name, tc.constraint_name, kcu.ordinal_position;

-- Indexes
select schemaname, tablename, indexname, indexdef
from pg_indexes
where schemaname not in ('pg_catalog', 'information_schema', 'pg_toast')
order by schemaname, tablename, indexname;

-- RLS status
select n.nspname as table_schema, c.relname as table_name, c.relrowsecurity, c.relforcerowsecurity
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where c.relkind = 'r'
  and n.nspname not in ('pg_catalog', 'information_schema', 'pg_toast')
order by n.nspname, c.relname;

-- RLS policies
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname not in ('pg_catalog', 'information_schema', 'pg_toast')
order by schemaname, tablename, policyname;

-- Functions
select n.nspname as schema_name, p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments,
       pg_get_function_result(p.oid) as result_type,
       l.lanname as language,
       p.prosecdef as security_definer,
       pg_get_functiondef(p.oid) as definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
join pg_language l on l.oid = p.prolang
where n.nspname not in ('pg_catalog', 'information_schema', 'pg_toast')
order by n.nspname, p.proname;

-- Triggers
select event_object_schema as table_schema,
       event_object_table as table_name,
       trigger_name, action_timing, event_manipulation,
       action_orientation, action_statement
from information_schema.triggers
where event_object_schema not in ('pg_catalog', 'information_schema', 'pg_toast')
order by event_object_schema, event_object_table, trigger_name, event_manipulation;
```

## Safe way to provide access (if you want the real schema documented)

Provide **read-only** access only, and do not paste secrets in chat:

- Preferred: run the SQL above and paste the results (or save them to a file in the workspace).
- Or: provide a read-only DB connection string via a local environment variable/file not committed to git (never the service role key).
- Or: provide Supabase CLI access configured locally (access token/project ref kept outside the repo).
