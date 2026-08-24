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
- **Phase 4 — Polish**: this README, `.env.example`, and `supabase/migrations/0001_init.sql`
  for the target schema.

This tool does **not** disburse funds or make allocation decisions automatically — every final
amount, spend figure, and decision note is staff-entered.

## Running locally

```bash
npm install
npm run dev
```

The app runs with **zero configuration** — it falls back to a local JSON file
(`.data/store.json`, gitignored) as a stand-in for Supabase, seeded from
`src/lib/categories-seed.ts` and `src/lib/submissions-seed.ts`. Every read/write goes through
`src/lib/store.ts`, which is written so swapping in real Supabase calls later doesn't require
touching any page or component.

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
- **No admin/service-role Supabase client.** Both public reads and staff writes go through the
  same anon-key client (`src/lib/supabase.ts`), with staff-only writes gated at the
  application layer rather than the database layer. `supabase/migrations/0001_init.sql` notes
  where to tighten this (move category writes behind a service-role key) once real per-staff
  Supabase Auth replaces the placeholder password.
- **"Influenced by citizen input" is a staff-set flag**, not automatically inferred from
  submission volume or content — that judgment call belongs to a person, matching the brief's
  non-goal of no automated allocation decisions.

## What's needed from you before a real deploy

1. **A Supabase project** — create one at supabase.com, then run
   `supabase/migrations/0001_init.sql` against it (via the SQL editor or the Supabase CLI).
   Put the project URL and anon key into `.env.local` (copy `.env.example` first):
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
   **Do not paste real keys into chat** — type them directly into `.env.local` or your deploy
   platform's environment variable settings.
2. **Real FY2026 budget data from the City Budget Officer** to replace the 15 placeholder
   line items — actual category names, proposed amounts, and areas — plus real execution data
   (final allocations and actual spend) as the fiscal year progresses, to replace the
   placeholder Phase 2/3 figures.
3. **A decision on real staff authentication** (Supabase Auth scoped to City Budget Office
   accounts) to replace the placeholder shared password before any real allocation data is
   entered here.
4. **Seed data for the real Supabase project** — once real budget data is available, either
   adapt `src/lib/categories-seed.ts`/`submissions-seed.ts` into SQL inserts, or re-enter line
   items through a future staff "add category" screen (not built in this demo — staff can
   currently only edit existing categories, not create new ones).
5. **Vercel deploy** — connect this GitHub repo to Vercel (recommended over drag-and-drop
   folder upload) and set the Supabase env vars there too.
