-- Fitness & Nutrition Tracker — Supabase (PostgreSQL) schema
-- Run this in the Supabase SQL Editor (or via `supabase db push`) to create
-- the tables used by the Express backend via @supabase/supabase-js.
--
-- Auth model: the backend uses the service-role key (bypasses RLS) and
-- enforces authorization with its own JWT middleware + user_id filters.
-- RLS is therefore enabled with NO public policies (deny-by-default for
-- anon/authenticated roles); all access goes through the server.

-- Keep updated_at current on every row change.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- users
-- ---------------------------------------------------------------------------
create table if not exists public.users (
  id                      uuid primary key default gen_random_uuid(),
  email                   text not null unique,
  password                text not null,
  name                    text,
  age                     int check (age between 13 and 100),
  gender                  text check (gender in ('male', 'female', 'other', 'prefer_not_to_say')),
  height                  numeric check (height between 90 and 250),
  weight                  numeric check (weight between 30 and 300),
  activity_level          text check (activity_level in ('sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active')),
  primary_goal            text check (primary_goal in ('fat_loss', 'muscle_gain', 'maintenance', 'endurance')),
  target_weight           numeric,
  target_date             date,
  dietary_preference      text not null default 'both'
                            check (dietary_preference in ('vegetarian', 'non_vegetarian', 'both')),
  daily_step_goal         int not null default 8000,
  is_email_verified       boolean not null default false,
  verification_token      text,
  reset_password_token    text,
  reset_password_expires  timestamptz,
  last_login_at           timestamptz,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

create index if not exists users_verification_token_idx
  on public.users (verification_token) where verification_token is not null;
create index if not exists users_reset_password_token_idx
  on public.users (reset_password_token) where reset_password_token is not null;

drop trigger if exists users_set_updated_at on public.users;
create trigger users_set_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- activity_logs (one entry per user per calendar date)
-- ---------------------------------------------------------------------------
create table if not exists public.activity_logs (
  id                    uuid primary key default gen_random_uuid(),
  user_id               uuid not null references public.users (id) on delete cascade,
  date                  date not null,
  workout_type          text not null,
  workout_type_custom   text,
  duration              int not null check (duration between 0 and 1440),
  intensity             text not null check (intensity in ('low', 'medium', 'high')),
  steps                 int not null default 0 check (steps between 0 and 100000),
  calories_burned       numeric not null default 0 check (calories_burned between 0 and 10000),
  resting_heart_rate    int check (resting_heart_rate between 30 and 220),
  spo2                  int check (spo2 between 70 and 100),
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  unique (user_id, date)
);

create index if not exists activity_logs_user_date_idx
  on public.activity_logs (user_id, date desc);

drop trigger if exists activity_logs_set_updated_at on public.activity_logs;
create trigger activity_logs_set_updated_at
  before update on public.activity_logs
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- daily_recommendations (one entry per user per calendar date)
-- ---------------------------------------------------------------------------
create table if not exists public.daily_recommendations (
  id                      uuid primary key default gen_random_uuid(),
  user_id                 uuid not null references public.users (id) on delete cascade,
  date                    date not null,
  category                text not null check (category in ('progressive_overload', 'active_recovery', 'cardio_boost', 'maintenance')),
  suggested_workout_type  text not null,
  target_duration         int not null,
  target_intensity        text not null check (target_intensity in ('low', 'medium', 'high')),
  step_target             int,
  rationale               text not null,
  is_accepted             boolean not null default false,
  is_dismissed            boolean not null default false,
  is_overridden           boolean not null default false,
  created_at              timestamptz not null default now(),
  unique (user_id, date)
);

create index if not exists daily_recommendations_user_date_idx
  on public.daily_recommendations (user_id, date desc);

-- ---------------------------------------------------------------------------
-- Row Level Security: enabled, no policies => anon/authenticated roles are
-- denied; only the service-role key (used by the Express backend) can access.
-- ---------------------------------------------------------------------------
alter table public.users enable row level security;
alter table public.activity_logs enable row level security;
alter table public.daily_recommendations enable row level security;
