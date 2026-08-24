-- Tagbilaran Bahandi schema
-- Run this in the Supabase SQL editor (or via `supabase db push`) on a fresh project.
--
-- Security model: staff auth in this demo is a single shared app-level
-- password behind an httpOnly cookie (src/lib/staff-auth.ts), not real
-- per-user Supabase Auth, so there is no auth.uid() to gate writes with
-- precisely. The app talks to Supabase using only the anon key (see
-- src/lib/supabase.ts) for both public reads and staff writes, with the
-- staff-only writes gated at the Next.js route/server-action layer instead
-- of at the database layer. Before a real deployment with real budget data,
-- replace this with real Supabase Auth scoped to City Budget Office staff
-- accounts, and move category writes behind a service-role key used only
-- from authenticated staff server actions — see the note on each policy
-- below.

create table if not exists public.budget_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text not null check (sector in (
    'Infrastructure & Public Works', 'Health Services',
    'Education & Youth Development', 'Social Welfare Services',
    'Public Safety & Disaster Risk Reduction', 'Environment & Sanitation',
    'Livelihood & Tourism', 'General Administration'
  )),
  description text not null,
  area text,
  fiscal_year text not null,
  proposed_amount numeric(14, 2) not null,
  final_amount numeric(14, 2),
  actual_spent numeric(14, 2),
  citizen_input_summary text,
  decision_notes text,
  input_influenced_decision boolean not null default false,
  data_source text not null default '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.budget_categories (id) on delete cascade,
  barangay text not null,
  input_text text not null,
  priority_rank smallint not null check (priority_rank between 1 and 5),
  submitted_at timestamptz not null default now()
);

create index if not exists submissions_category_id_idx
  on public.submissions (category_id, submitted_at);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.budget_categories enable row level security;
alter table public.submissions enable row level security;

create policy "budget_categories are publicly readable" on public.budget_categories
  for select to anon, authenticated using (true);

create policy "submissions are publicly readable" on public.submissions
  for select to anon, authenticated using (true);

-- Residents submit their own priority input directly with the anon key.
create policy "anyone can submit priority input" on public.submissions
  for insert to anon, authenticated with check (true);

-- Demo-only: allows the app's staff panel (gated by a shared password at
-- the application layer, not by Supabase Auth) to update allocations using
-- the anon key. Tighten this before handling real budget data — e.g. move
-- to a service-role key used only from authenticated staff server actions,
-- once real per-staff-user Supabase Auth is in place.
create policy "demo: anon can update budget_categories" on public.budget_categories
  for update to anon, authenticated using (true) with check (true);

-- No delete policies: nothing in this app deletes categories or submissions.

-- ============================================================
-- Seed data: FY2026 placeholder budget categories and a sample of citizen
-- submissions, mirroring src/lib/categories-seed.ts and
-- src/lib/submissions-seed.ts (the mock store used until this is wired up).
-- Run scripts/export-seed.md (or copy values from those two files) to keep
-- this in sync if the mock data changes before a real deploy.
-- ============================================================

-- Intentionally left for manual seeding: copy the arrays in
-- src/lib/categories-seed.ts and src/lib/submissions-seed.ts into insert
-- statements here (or write a one-off seed script) once a real Supabase
-- project exists, rather than duplicating ~50 rows of placeholder data in
-- two places that could drift apart during development.
