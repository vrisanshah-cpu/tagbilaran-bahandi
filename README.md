# Tagbilaran Bahandi

A demo tool for Tagbilaran City's Open Government Partnership commitment **PHTAG0001 — Open
Budget for an Inclusive and Responsive Budgeting**. The commitment names budget
underutilization — funds going unspent or misallocated because citizen input isn't
effectively gathered or connected to actual budget decisions — as the core problem. This tool
lets residents weigh in on budget priorities and lets anyone see how (or whether) that input
shaped the final allocation, and where allocated funds went unspent.

Built with Next.js (App Router), Supabase (Postgres), and Tailwind CSS.

## What's built

- **Phase 1 — Budget priority input** (`/`, `/category/[id]`): a public list of FY2026 budget
  line items (placeholder amounts, each tagged `[PLACEHOLDER - VERIFY WITH CITY BUDGET
  OFFICER]`), filterable by sector. Residents submit a 1-5 priority ranking and a comment tied
  to their barangay on each category's detail page.
- **Phase 2 — Allocation outcome tracking** (`/staff`, `/staff/category/[id]`): a staff panel,
  gated by a placeholder shared password, where City Budget Office staff record the final
  allocation, actual spend to date, a citizen input summary, decision notes, and whether
  citizen input clearly influenced the outcome.
- **Phase 3 — Public underutilization/impact dashboard** (`/dashboard`): compares proposed vs.
  final vs. actually-spent amounts per category, flags categories where 25%+ of the final
  allocation is unspent, and shows citywide stats (total submissions, barangays represented,
  how many categories were marked as influenced by citizen input).
- **Phase 4 — Polish + real backend**: wired to the shared Supabase project used by every city
  civic-tech demo in this workspace, with all tables prefixed `tagbilaran_` so they don't
  collide with other ventures' tables in the same database. See `supabase/migrations/0001_init.sql`.

This tool does **not** disburse funds or make allocation decisions automatically — every final
amount, spend figure, and decision note is staff-entered.

## Running locally

```bash
npm install
npm run dev
```

Without a `.env.local`, the app runs with **zero configuration** — it falls back to a local
JSON file (`.data/store.json`, gitignored) as a stand-in for Supabase, seeded from
`src/lib/categories-seed.ts` and `src/lib/submissions-seed.ts`. Every read/write goes through
`src/lib/store.ts`, which is written so real Supabase calls don't require touching any page or
component. With `.env.local` filled in (see `.env.example`), it reads/writes the real
`tagbilaran_*` tables in the shared Supabase project instead.

Staff panel demo login: any name, password `bahandi2026` (or the value of `STAFF_DEMO_PASSWORD`
if set).

## Engineering decisions made without stopping to ask

- **Budget line items mix citywide sector totals and specific per-barangay projects** (e.g.
  "Citywide Road Rehabilitation Program" alongside "Booy Coastal Road & Seawall Improvement"),
  which matches how Philippine LGU capital budgets are typically itemized and gives the
  underutilization dashboard more realistic variation to show.
- **All 15 budget categories and ~34 sample citizen submissions are placeholder content**,
  modeled on the kinds of line items and resident concerns a Bohol coastal city budget
  plausibly carries (roads, flood control, health stations, school repair, DRRM equipment,
  solid waste, tourism/livelihood), not sourced from an actual City of Tagbilaran budget
  document. Sample submissions include a few written in Bisaya, reflecting how residents would
  actually write in, even though the interface itself is English per the brief.
- **A deliberate mix of outcomes is seeded**: some categories fully funded and fully spent,
  some funded but significantly underspent (flagged on the dashboard), some cut from the
  proposed amount, and some still pending a decision — so the dashboard and staff panel both
  have something real to show on first run rather than all-zero or all-green data.
- **Staff auth is a single shared demo password behind an httpOnly cookie**
  (`src/lib/staff-auth.ts`, `src/proxy.ts`), explicitly a concept screen, not real per-user
  auth. Next.js's proxy matcher doesn't cover Server Function calls, so every staff-only
  server action also calls `requireStaffSession()` directly.
- **Public reads/inserts use the anon-key client** (`src/lib/supabase.ts`); **staff allocation
  edits use a service-role admin client** (`src/lib/supabase-admin.ts`, server-only). RLS on
  `tagbilaran_budget_categories` has no anon/authenticated write policy at all — only the
  service-role client (which bypasses RLS) can update it, so a staff edit is gated by both the
  placeholder password *and* the database layer.
- **This app shares one Supabase project with every other city civic-tech demo** in this
  workspace, per instruction. All tables are prefixed `tagbilaran_` to avoid collisions; RLS
  policies are scoped per-table regardless of what else lives in the same database.
- **"Influenced by citizen input" is a staff-set flag**, not automatically inferred from
  submission volume or content — that judgment call belongs to a person, matching the brief's
  non-goal of no automated allocation decisions.

## What's needed from you

1. **Run the schema migration.** I could not execute the `CREATE TABLE` migration myself — the
   anon and service-role keys only let the app read/write rows in tables that already exist;
   creating them needs either the project's Postgres password or a Supabase personal access
   token, neither of which I have. One-time step: open
   [the SQL Editor for this project](https://supabase.com/dashboard/project/ufwmhteokbdetqvybped/sql/new),
   paste in the full contents of `supabase/migrations/0001_init.sql`, and click Run. This
   creates `tagbilaran_budget_categories` and `tagbilaran_submissions` and loads the placeholder
   seed data. Takes under a minute; nothing else in this app will show real data until this runs.
2. **Real FY2026 budget data from the City Budget Officer** to replace the 15 placeholder
   line items — actual category names, proposed amounts, and areas — plus real execution data
   (final allocations and actual spend) as the fiscal year progresses.
3. **A decision on real staff authentication** (Supabase Auth scoped to City Budget Office
   accounts) to replace the placeholder shared password before any real allocation data is
   entered here.
4. **Rotate the credentials pasted into this chat** — the Supabase service-role key and the
   Vercel access token in particular, since chat isn't a secure secrets store regardless of
   whether they end up used.
