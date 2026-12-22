-- LensLink / Photographer Booking Marketplace
-- PROPOSED Supabase/PostgreSQL schema (design artifact)
-- Generated: 2026-12-22
-- Source: photographer_booking_marketplace_prd.md + technical_prd.md (this workspace)
--
-- IMPORTANT STATUS
-- - This is NOT an export of an existing Supabase database.
-- - The live Supabase database was not accessible during inspection (no credentials,
--   no Supabase project link/CLI, no migrations/schema files found in workspace).
-- - Tables/relationships below are derived from the PRD/Technical PRD only.
-- - Do not treat this as the actual deployed database structure.
-- - No secrets are included. Do not use service role keys in client code.
--
-- Supabase note:
-- - The PRD models app users as `users`. In Supabase, you may map this to
--   `auth.users` (recommended) via a `public.profiles` table keyed by auth user id.
-- - This file keeps the PRD shape explicit and includes an optional mapping note.

begin;

-- Extensions
create extension if not exists pgcrypto;      -- gen_random_uuid()
create extension if not exists citext;         -- case-insensitive email
create extension if not exists pg_trgm;        -- trigram search
create extension if not exists btree_gist;     -- exclusion constraint support (booking overlap)

-- =========================
-- Enums
-- =========================
do $$ begin
  create type user_role as enum ('customer', 'photographer', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type user_status as enum ('active', 'suspended', 'deleted');
exception when duplicate_object then null; end $$;

do $$ begin
  create type verification_status as enum ('unverified', 'pending', 'verified', 'rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type portfolio_moderation_status as enum ('active', 'flagged', 'removed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type package_pricing_type as enum ('fixed', 'from', 'quote_only');
exception when duplicate_object then null; end $$;

do $$ begin
  create type deposit_type as enum ('none', 'percent', 'fixed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type availability_override_status as enum ('available', 'unavailable', 'booked_block');
exception when duplicate_object then null; end $$;

do $$ begin
  create type availability_source as enum ('manual', 'booking');
exception when duplicate_object then null; end $$;

do $$ begin
  create type booking_status as enum (
    'draft',
    'request_sent',
    'awaiting_photographer_response',
    'more_info_requested',
    'accepted_awaiting_payment',
    'confirmed',
    'in_progress',
    'completed',
    'declined',
    'cancelled',
    'disputed',
    'refunded'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type message_type as enum ('text', 'system');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_provider as enum ('stripe');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_type as enum ('deposit', 'balance', 'full', 'refund');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_status as enum ('pending', 'requires_action', 'succeeded', 'failed', 'refunded', 'partially_refunded');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payout_status as enum ('pending', 'paid', 'failed', 'reversed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type review_status as enum ('published', 'hidden', 'pending_moderation');
exception when duplicate_object then null; end $$;

do $$ begin
  create type notification_channel as enum ('in_app', 'email', 'sms');
exception when duplicate_object then null; end $$;

do $$ begin
  create type verification_record_type as enum ('identity', 'business', 'phone', 'email');
exception when duplicate_object then null; end $$;

do $$ begin
  create type verification_record_status as enum ('pending', 'approved', 'rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type report_target_type as enum ('profile', 'portfolio_item', 'review', 'message', 'user');
exception when duplicate_object then null; end $$;

do $$ begin
  create type report_status as enum ('open', 'investigating', 'resolved', 'dismissed');
exception when duplicate_object then null; end $$;

-- =========================
-- Utility
-- =========================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =========================
-- Users / Profiles
-- =========================
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email citext unique,
  phone text unique,
  password_hash text, -- nullable for SSO later; if using Supabase Auth, auth.users stores credentials
  role user_role not null default 'customer',
  status user_status not null default 'active',
  email_verified_at timestamptz,
  phone_verified_at timestamptz,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_contact_check check (email is not null or phone is not null)
);

create table if not exists public.customer_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  default_location text,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.photographer_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  display_name text,
  studio_name text,
  slug text unique,
  bio text,
  profile_image_url text,
  location_city text,
  location_area text,
  country text,
  service_radius_km numeric(6,2),
  service_areas jsonb not null default '[]'::jsonb,
  years_experience integer,
  languages text[] not null default '{}',
  starting_price_amount numeric(12,2),
  starting_price_currency char(3),
  response_time_minutes_avg integer,
  verification_status verification_status not null default 'unverified',
  is_published boolean not null default false,
  published_at timestamptz,
  booking_policy text,
  cancellation_policy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint photographer_profiles_years_experience_check check (years_experience is null or years_experience >= 0),
  constraint photographer_profiles_starting_price_check check (starting_price_amount is null or starting_price_amount >= 0),
  constraint photographer_profiles_service_radius_check check (service_radius_km is null or service_radius_km >= 0)
);

-- =========================
-- Categories / Discovery
-- =========================
create table if not exists public.photography_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  icon_url text,
  cover_image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- PRD notes "specialties (normalized join table)"; this proposed schema models
-- photographer specialties/categories via the photographer_categories join table.
create table if not exists public.photographer_categories (
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  category_id uuid not null references public.photography_categories(id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (photographer_id, category_id)
);

-- =========================
-- Portfolio
-- =========================
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  category_id uuid references public.photography_categories(id) on delete set null,
  album_name text,
  title text,
  caption text,
  original_key text not null,
  display_key text,
  thumb_key text,
  width integer,
  height integer,
  size_bytes bigint,
  content_type text,
  sort_order integer not null default 0,
  is_cover boolean not null default false,
  moderation_status portfolio_moderation_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint portfolio_items_dimensions_check check (
    (width is null or width > 0) and (height is null or height > 0)
  ),
  constraint portfolio_items_size_check check (size_bytes is null or size_bytes >= 0)
);

-- =========================
-- Packages / Add-ons
-- =========================
create table if not exists public.service_packages (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  name text not null,
  description text,
  price_amount numeric(12,2) not null default 0,
  currency char(3) not null,
  pricing_type package_pricing_type not null default 'fixed',
  duration_minutes integer,
  included_images_count integer,
  delivery_method text,
  delivery_time_days integer,
  inclusions jsonb not null default '[]'::jsonb,
  deposit_type deposit_type not null default 'none',
  deposit_value numeric(12,2),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint service_packages_price_check check (price_amount >= 0),
  constraint service_packages_duration_check check (duration_minutes is null or duration_minutes > 0),
  constraint service_packages_images_check check (included_images_count is null or included_images_count >= 0),
  constraint service_packages_delivery_days_check check (delivery_time_days is null or delivery_time_days >= 0),
  constraint service_packages_deposit_check check (
    (deposit_type = 'none' and deposit_value is null)
    or (deposit_type = 'percent' and deposit_value is not null and deposit_value > 0 and deposit_value <= 100)
    or (deposit_type = 'fixed' and deposit_value is not null and deposit_value > 0)
  )
);

create table if not exists public.package_addons (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.service_packages(id) on delete cascade,
  name text not null,
  description text,
  price_amount numeric(12,2) not null default 0,
  currency char(3) not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint package_addons_price_check check (price_amount >= 0)
);

-- =========================
-- Availability
-- =========================
create table if not exists public.availability_rules (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  day_of_week smallint, -- 0=Sunday .. 6=Saturday (nullable for non-recurring rule shape)
  start_time_local time not null,
  end_time_local time not null,
  timezone text not null default 'UTC',
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint availability_rules_day_check check (day_of_week is null or (day_of_week >= 0 and day_of_week <= 6)),
  constraint availability_rules_time_check check (end_time_local > start_time_local)
);

create table if not exists public.availability_overrides (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  date date not null,
  start_time_local time,
  end_time_local time,
  status availability_override_status not null,
  source availability_source not null default 'manual',
  booking_id uuid, -- FK added after bookings table
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint availability_overrides_time_check check (
    (start_time_local is null and end_time_local is null)
    or (start_time_local is not null and end_time_local is not null and end_time_local > start_time_local)
  )
);

-- =========================
-- Bookings
-- =========================
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_reference text not null unique, -- human-readable; generated by app layer
  customer_id uuid not null references public.users(id) on delete restrict,
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete restrict,
  package_id uuid references public.service_packages(id) on delete set null,
  status booking_status not null default 'request_sent',
  event_type text,
  start_at timestamptz not null,
  end_at timestamptz not null,
  timezone text not null default 'UTC',
  location_text text,
  location_lat double precision,
  location_lng double precision,
  brief text,
  people_count integer,
  subtotal_amount numeric(12,2) not null default 0,
  addons_amount numeric(12,2) not null default 0,
  platform_fee_amount numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null default 0,
  currency char(3) not null,
  deposit_amount numeric(12,2) not null default 0,
  balance_amount numeric(12,2) not null default 0,
  payment_due_at timestamptz,
  accepted_at timestamptz,
  declined_at timestamptz,
  confirmed_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  cancellation_reason text,
  decline_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_time_check check (end_at > start_at),
  constraint bookings_people_check check (people_count is null or people_count > 0),
  constraint bookings_amounts_check check (
    subtotal_amount >= 0 and addons_amount >= 0 and platform_fee_amount >= 0 and
    total_amount >= 0 and deposit_amount >= 0 and balance_amount >= 0
  ),
  constraint bookings_location_lat_check check (location_lat is null or (location_lat >= -90 and location_lat <= 90)),
  constraint bookings_location_lng_check check (location_lng is null or (location_lng >= -180 and location_lng <= 180))
);

alter table public.availability_overrides
  add constraint availability_overrides_booking_id_fkey
  foreign key (booking_id) references public.bookings(id) on delete set null;

create table if not exists public.booking_addons (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  addon_id uuid references public.package_addons(id) on delete set null,
  name_snapshot text not null,
  price_snapshot numeric(12,2) not null default 0,
  currency char(3) not null,
  created_at timestamptz not null default now(),
  constraint booking_addons_price_check check (price_snapshot >= 0)
);

create table if not exists public.booking_status_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  from_status booking_status,
  to_status booking_status not null,
  actor_user_id uuid references public.users(id) on delete set null,
  reason text,
  created_at timestamptz not null default now()
);

-- =========================
-- Messaging
-- =========================
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings(id) on delete set null,
  customer_id uuid not null references public.users(id) on delete restrict,
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete restrict,
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint conversations_participants_check check (customer_id <> photographer_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_user_id uuid not null references public.users(id) on delete restrict,
  body text not null,
  message_type message_type not null default 'text',
  read_at timestamptz,
  created_at timestamptz not null default now(),
  constraint messages_body_check check (char_length(trim(body)) > 0)
);

-- =========================
-- Payments / Payouts
-- =========================
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  provider payment_provider not null default 'stripe',
  provider_payment_intent_id text,
  provider_checkout_session_id text,
  type payment_type not null,
  amount numeric(12,2) not null,
  currency char(3) not null,
  status payment_status not null default 'pending',
  idempotency_key text,
  raw_provider_event_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint payments_amount_check check (amount >= 0)
);

create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete restrict,
  booking_id uuid references public.bookings(id) on delete set null,
  provider_transfer_id text,
  amount numeric(12,2) not null,
  currency char(3) not null,
  status payout_status not null default 'pending',
  scheduled_for timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint payouts_amount_check check (amount >= 0)
);

-- =========================
-- Reviews
-- =========================
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.users(id) on delete restrict,
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete restrict,
  rating_overall smallint not null,
  rating_professionalism smallint,
  rating_communication smallint,
  rating_quality smallint,
  rating_punctuality smallint,
  comment text,
  photographer_response text,
  status review_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reviews_rating_overall_check check (rating_overall between 1 and 5),
  constraint reviews_rating_professionalism_check check (rating_professionalism is null or rating_professionalism between 1 and 5),
  constraint reviews_rating_communication_check check (rating_communication is null or rating_communication between 1 and 5),
  constraint reviews_rating_quality_check check (rating_quality is null or rating_quality between 1 and 5),
  constraint reviews_rating_punctuality_check check (rating_punctuality is null or rating_punctuality between 1 and 5)
);

-- =========================
-- Notifications / Verification / Reports / Audit
-- =========================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  data jsonb not null default '{}'::jsonb,
  channel notification_channel not null default 'in_app',
  read_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.verification_records (
  id uuid primary key default gen_random_uuid(),
  photographer_id uuid not null references public.photographer_profiles(user_id) on delete cascade,
  type verification_record_type not null,
  status verification_record_status not null default 'pending',
  provider_reference text,
  submitted_at timestamptz not null default now(),
  reviewed_by_admin_id uuid references public.users(id) on delete set null,
  reviewed_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_user_id uuid references public.users(id) on delete set null,
  target_type report_target_type not null,
  target_id uuid not null,
  reason text not null,
  details text,
  status report_status not null default 'open',
  resolved_by_admin_id uuid references public.users(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.users(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- =========================
-- Indexes (PRD minimum + practical)
-- =========================
create index if not exists idx_users_role on public.users(role);
create index if not exists idx_users_status on public.users(status);

create index if not exists idx_photographer_profiles_location_city on public.photographer_profiles(location_city);
create index if not exists idx_photographer_profiles_verification_status on public.photographer_profiles(verification_status);
create index if not exists idx_photographer_profiles_published on public.photographer_profiles(is_published);
create index if not exists idx_photographer_profiles_name_trgm on public.photographer_profiles using gin (coalesce(display_name, '') gin_trgm_ops);
create index if not exists idx_photographer_profiles_bio_trgm on public.photographer_profiles using gin (coalesce(bio, '') gin_trgm_ops);

create index if not exists idx_photographer_categories_category_id on public.photographer_categories(category_id);

create index if not exists idx_portfolio_items_photographer_id on public.portfolio_items(photographer_id);
create index if not exists idx_portfolio_items_category_id on public.portfolio_items(category_id);

create index if not exists idx_service_packages_photographer_id on public.service_packages(photographer_id);
create index if not exists idx_service_packages_price_amount on public.service_packages(price_amount);
create index if not exists idx_service_packages_active on public.service_packages(is_active);

create index if not exists idx_package_addons_package_id on public.package_addons(package_id);

create index if not exists idx_availability_rules_photographer_id on public.availability_rules(photographer_id);
create index if not exists idx_availability_overrides_photographer_date on public.availability_overrides(photographer_id, date);
create index if not exists idx_availability_overrides_booking_id on public.availability_overrides(booking_id);

create index if not exists idx_bookings_customer_id on public.bookings(customer_id);
create index if not exists idx_bookings_photographer_id on public.bookings(photographer_id);
create index if not exists idx_bookings_package_id on public.bookings(package_id);
create index if not exists idx_bookings_status on public.bookings(status);
create index if not exists idx_bookings_start_at on public.bookings(start_at);
create index if not exists idx_bookings_photographer_time on public.bookings(photographer_id, start_at, end_at);

create index if not exists idx_booking_addons_booking_id on public.booking_addons(booking_id);
create index if not exists idx_booking_addons_addon_id on public.booking_addons(addon_id);

create index if not exists idx_booking_status_history_booking_id on public.booking_status_history(booking_id);
create index if not exists idx_booking_status_history_actor_user_id on public.booking_status_history(actor_user_id);

create index if not exists idx_conversations_booking_id on public.conversations(booking_id);
create index if not exists idx_conversations_customer_id on public.conversations(customer_id);
create index if not exists idx_conversations_photographer_id on public.conversations(photographer_id);

create index if not exists idx_messages_conversation_id on public.messages(conversation_id);
create index if not exists idx_messages_sender_user_id on public.messages(sender_user_id);
create index if not exists idx_messages_created_at on public.messages(created_at);

create unique index if not exists idx_payments_provider_payment_intent_id
  on public.payments(provider, provider_payment_intent_id)
  where provider_payment_intent_id is not null;
create unique index if not exists idx_payments_provider_checkout_session_id
  on public.payments(provider, provider_checkout_session_id)
  where provider_checkout_session_id is not null;
create unique index if not exists idx_payments_provider_idempotency_key
  on public.payments(provider, idempotency_key)
  where idempotency_key is not null;
create index if not exists idx_payments_booking_id on public.payments(booking_id);
create index if not exists idx_payments_status on public.payments(status);

create unique index if not exists idx_payouts_provider_transfer_id
  on public.payouts(provider_transfer_id)
  where provider_transfer_id is not null;
create index if not exists idx_payouts_photographer_id on public.payouts(photographer_id);
create index if not exists idx_payouts_booking_id on public.payouts(booking_id);
create index if not exists idx_payouts_status on public.payouts(status);

create index if not exists idx_reviews_photographer_id on public.reviews(photographer_id);
create index if not exists idx_reviews_customer_id on public.reviews(customer_id);
create index if not exists idx_reviews_status on public.reviews(status);

create index if not exists idx_notifications_user_id on public.notifications(user_id);
create index if not exists idx_notifications_read_at on public.notifications(read_at);
create index if not exists idx_notifications_created_at on public.notifications(created_at desc);

create index if not exists idx_verification_records_photographer_id on public.verification_records(photographer_id);
create index if not exists idx_verification_records_status on public.verification_records(status);

create index if not exists idx_reports_reporter_user_id on public.reports(reporter_user_id);
create index if not exists idx_reports_target on public.reports(target_type, target_id);
create index if not exists idx_reports_status on public.reports(status);

create index if not exists idx_audit_logs_actor_user_id on public.audit_logs(actor_user_id);
create index if not exists idx_audit_logs_target on public.audit_logs(target_type, target_id);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- Optional defense-in-depth booking overlap guard (design note / use with care):
-- A full partial exclusion constraint depends on how blocking statuses are modeled.
-- Example approach (enable only after validating status semantics):
-- alter table public.bookings
--   add constraint bookings_no_overlap
--   exclude using gist (
--     photographer_id with =,
--     tstzrange(start_at, end_at, '[)') with &&
--   )
--   where (status in ('accepted_awaiting_payment','confirmed','in_progress'));

-- =========================
-- updated_at triggers
-- =========================
create trigger set_users_updated_at before update on public.users
for each row execute function public.set_updated_at();

create trigger set_customer_profiles_updated_at before update on public.customer_profiles
for each row execute function public.set_updated_at();

create trigger set_photographer_profiles_updated_at before update on public.photographer_profiles
for each row execute function public.set_updated_at();

create trigger set_photography_categories_updated_at before update on public.photography_categories
for each row execute function public.set_updated_at();

create trigger set_portfolio_items_updated_at before update on public.portfolio_items
for each row execute function public.set_updated_at();

create trigger set_service_packages_updated_at before update on public.service_packages
for each row execute function public.set_updated_at();

create trigger set_package_addons_updated_at before update on public.package_addons
for each row execute function public.set_updated_at();

create trigger set_availability_rules_updated_at before update on public.availability_rules
for each row execute function public.set_updated_at();

create trigger set_availability_overrides_updated_at before update on public.availability_overrides
for each row execute function public.set_updated_at();

create trigger set_bookings_updated_at before update on public.bookings
for each row execute function public.set_updated_at();

create trigger set_conversations_updated_at before update on public.conversations
for each row execute function public.set_updated_at();

create trigger set_payments_updated_at before update on public.payments
for each row execute function public.set_updated_at();

create trigger set_payouts_updated_at before update on public.payouts
for each row execute function public.set_updated_at();

create trigger set_reviews_updated_at before update on public.reviews
for each row execute function public.set_updated_at();

create trigger set_verification_records_updated_at before update on public.verification_records
for each row execute function public.set_updated_at();

create trigger set_reports_updated_at before update on public.reports
for each row execute function public.set_updated_at();

-- =========================
-- RLS (PROPOSED STARTING POINT - NOT LIVE DB POLICIES)
-- =========================
-- The live Supabase RLS policies could not be inspected.
-- Below are suggested policy patterns to adapt; review carefully before use.
--
-- alter table public.users enable row level security;
-- alter table public.customer_profiles enable row level security;
-- alter table public.photographer_profiles enable row level security;
-- ... enable RLS on all public tables ...
--
-- Example patterns (Supabase Auth):
-- -- profiles: user can read/update own row
-- create policy "users_select_own" on public.users
--   for select using (id = auth.uid());
-- create policy "users_update_own" on public.users
--   for update using (id = auth.uid());
--
-- -- public photographer discovery: published profiles are readable
-- create policy "photographer_profiles_public_read" on public.photographer_profiles
--   for select using (is_published = true);
-- create policy "photographer_profiles_owner_read" on public.photographer_profiles
--   for select using (user_id = auth.uid());
--
-- -- bookings: participants only
-- create policy "bookings_participant_read" on public.bookings
--   for select using (customer_id = auth.uid() or photographer_id = auth.uid());
--
-- Admin access should be enforced via a trusted server role/function or a carefully
-- controlled admin-role claim check.

commit;
