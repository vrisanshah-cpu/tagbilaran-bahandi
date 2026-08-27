-- Tagbilaran Bahandi schema
-- Run this in the Supabase SQL editor (or via `supabase db push`) against
-- the shared civic-tech Supabase project used by every city venture in this
-- workspace. Table names are prefixed `tagbilaran_` so they can't collide
-- with another venture's tables in the same Postgres database — do not
-- rename them to drop the prefix.
--
-- Security model: staff auth in this demo is a single shared app-level
-- password behind an httpOnly cookie (src/lib/staff-auth.ts), not real
-- per-user Supabase Auth, so there is no auth.uid() to gate staff writes
-- with. Public reads and the public "submit priority input" insert use the
-- anon key (src/lib/supabase.ts) under the RLS policies below. Staff
-- allocation edits use the service-role client (src/lib/supabase-admin.ts),
-- which bypasses RLS entirely and is only ever invoked from the staff
-- server action after requireStaffSession() passes — so budget_categories
-- intentionally has no anon/authenticated write policy at all.

create table if not exists public.tagbilaran_budget_categories (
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

create table if not exists public.tagbilaran_submissions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.tagbilaran_budget_categories (id) on delete cascade,
  barangay text not null,
  input_text text not null,
  priority_rank smallint not null check (priority_rank between 1 and 5),
  submitted_at timestamptz not null default now()
);

create index if not exists tagbilaran_submissions_category_id_idx
  on public.tagbilaran_submissions (category_id, submitted_at);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.tagbilaran_budget_categories enable row level security;
alter table public.tagbilaran_submissions enable row level security;

create policy "tagbilaran_budget_categories are publicly readable" on public.tagbilaran_budget_categories
  for select to anon, authenticated using (true);

create policy "tagbilaran_submissions are publicly readable" on public.tagbilaran_submissions
  for select to anon, authenticated using (true);

-- Residents submit their own priority input directly with the anon key.
create policy "anyone can submit tagbilaran priority input" on public.tagbilaran_submissions
  for insert to anon, authenticated with check (true);

-- No update/delete policies on either table for anon/authenticated: staff
-- allocation edits go through the service-role client only (bypasses RLS),
-- and nothing in this app deletes categories or submissions.

-- ============================================================
-- Seed data: FY2026 placeholder budget categories and a representative
-- sample of citizen submissions, generated from
-- src/lib/categories-seed.ts and src/lib/submissions-seed.ts (the mock
-- store used as a local fallback when Supabase env vars aren't set). Keep
-- these in sync if the mock data changes.
-- ============================================================

insert into public.tagbilaran_budget_categories
  (id, name, sector, description, area, fiscal_year, proposed_amount, final_amount, actual_spent, citizen_input_summary, decision_notes, input_influenced_decision, data_source, created_at, updated_at)
values
  ('a9b5cc2e-093f-4a33-83b5-e65ab352547a', 'Citywide Road Rehabilitation Program', 'Infrastructure & Public Works', 'Asphalt overlay and concrete repair of priority city roads showing heavy deterioration, selected from barangay road-condition reports submitted in early 2026.', null, '2026', 85000000, 78000000, 52000000, '127 submissions across 11 barangays; road condition and flooding on access roads were the most-cited concern, ranked highest priority by residents in Dao, Cogon, and Manga.', 'Funded near the proposed level; two lowest-traffic segments originally scoped were deferred to FY2027 after review with City Engineering. Disbursement is phased by quarter, which is why spend-to-date trails the final allocation midway through the fiscal year.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-12T09:00:00+08:00', '2026-07-05T14:30:00+08:00'),
  ('45119c04-ace9-43e7-ab23-dc4a2d1ce5ed', 'Booy Coastal Road & Seawall Improvement', 'Infrastructure & Public Works', 'Reinforcement of the coastal road shoulder and seawall segment in Booy exposed to storm-surge erosion during the habagat season.', 'Booy', '2026', 22000000, 22000000, 22000000, '18 submissions from Booy residents, nearly all ranking this as their top priority after storm damage in late 2025.', 'Approved at the full requested amount and completed ahead of the 2026 habagat season given the safety urgency residents raised.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-12T09:00:00+08:00', '2026-06-20T11:00:00+08:00'),
  ('25e1d0fa-86ee-4227-80fa-2d1146140982', 'Drainage & Flood Control Upgrade', 'Infrastructure & Public Works', 'Box culvert replacement and canal desilting along the Dampas drainage line, a recurring flood point during heavy rains.', 'Dampas', '2026', 30000000, 18000000, 6000000, '22 submissions from Dampas and neighboring areas describing repeated flooding; ranked as a high priority by respondents.', 'Cut to 18M citywide due to overall capital budget constraints this fiscal year; only the most severe culvert section was retained in scope. Work has not progressed past initial site clearing, which the City Engineering Office attributes to right-of-way negotiations with affected lot owners — this is flagged on the public dashboard as a significant underutilization case.', false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-15T09:00:00+08:00', '2026-07-30T10:00:00+08:00'),
  ('396b6890-fa1d-4609-bb54-177a28e060b7', 'City Health Office Modernization & Rural Health Unit Upgrades', 'Health Services', 'Equipment upgrades and minor renovation across the City Health Office and barangay health stations, including cold-chain storage for vaccines.', null, '2026', 40000000, 40000000, 34000000, '64 submissions citywide; long wait times and limited equipment at barangay health stations were recurring comments, especially from Ubujan and San Isidro.', 'Funded in full. Equipment procurement is largely complete; remaining balance is allocated to the last delivery batch expected before fiscal year-end.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-12T09:00:00+08:00', '2026-07-18T09:00:00+08:00'),
  ('9ee9af86-a603-477c-a8ba-5c216c00ee28', 'Barangay Health Station Expansion - Cabawan', 'Health Services', 'Construction of an additional consultation room and expanded waiting area at the Cabawan barangay health station.', 'Cabawan', '2026', 8000000, null, null, null, null, false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-02-01T09:00:00+08:00', '2026-02-01T09:00:00+08:00'),
  ('9e069057-f075-4342-86f7-9bb418536743', 'Public School Building Repair & Classroom Construction', 'Education & Youth Development', 'Roof and structural repair of aging classroom buildings plus construction of additional classrooms at overcrowded city-run elementary schools.', null, '2026', 35000000, 30000000, 30000000, '41 submissions, largely from parents in Taloto and Poblacion III citing classroom overcrowding and leaking roofs during rainy season.', 'Funded at 30M after prioritizing the three schools with the most urgent structural reports; fully disbursed and construction completed before the current school year began.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-14T09:00:00+08:00', '2026-06-01T09:00:00+08:00'),
  ('cef0f27d-25bb-4a4c-a96c-2840bc2f0963', 'Youth Sports & Skills Training Center', 'Education & Youth Development', 'Proposed multi-purpose youth center in Poblacion II offering sports facilities and short-course skills training for out-of-school youth.', 'Poblacion II', '2026', 12000000, 5000000, 0, '9 submissions expressing general support, but volume was low compared to other categories this cycle.', 'Reduced to a feasibility-and-design-only allocation (5M) pending a fuller cost-benefit review; construction was not started this fiscal year, which is why spend-to-date is zero against the reduced allocation.', false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-20T09:00:00+08:00', '2026-05-10T09:00:00+08:00'),
  ('87383fc3-d038-4caf-b2a2-03fbfe215adf', 'Social Pension & Assistance to Indigent Families', 'Social Welfare Services', 'Cash assistance and social pension top-ups administered through the City Social Welfare and Development Office for senior citizens and indigent households.', null, '2026', 25000000, 25000000, 23000000, '53 submissions citywide requesting expanded coverage and faster release schedules.', 'Funded in full; release schedule was moved from quarterly to bimonthly in direct response to submissions requesting faster disbursement.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-12T09:00:00+08:00', '2026-07-25T09:00:00+08:00'),
  ('077af9d4-a8d6-4033-8b54-4fd6a45f0e9e', 'Day Care Center Rehabilitation - Mansasa', 'Social Welfare Services', 'Repair and furniture replacement for the Mansasa barangay day care center serving pre-school-age children.', 'Mansasa', '2026', 6000000, null, null, null, null, false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-02-03T09:00:00+08:00', '2026-02-03T09:00:00+08:00'),
  ('6fd07b28-a692-4e26-9c5f-bbcb26e94547', 'Barangay Disaster Risk Reduction & Management Equipment', 'Public Safety & Disaster Risk Reduction', 'Early-warning sirens, rescue equipment, and evacuation-center generator sets distributed across flood- and storm-prone barangays.', null, '2026', 18000000, 18000000, 10000000, '36 submissions, concentrated in coastal and low-lying barangays (Booy, Dao, Tiptip) requesting better flood early-warning systems.', 'Funded in full; equipment procurement is ahead of last year''s pace but not yet complete, with the remaining batch scheduled for delivery before the next storm season.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-16T09:00:00+08:00', '2026-07-10T09:00:00+08:00'),
  ('24fbab6f-da09-433d-8330-f64ea891f838', 'CCTV & Public Safety Surveillance Expansion', 'Public Safety & Disaster Risk Reduction', 'Additional CCTV coverage along Poblacion I commercial streets and public plazas.', 'Poblacion I', '2026', 10000000, 4000000, 4000000, '7 submissions, mixed support — some residents raised privacy questions alongside safety requests.', 'Scaled down to a single-phase pilot along two streets rather than the full commercial district originally proposed, given the limited submission volume and budget competition from higher-priority DRRM equipment.', false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-22T09:00:00+08:00', '2026-05-15T09:00:00+08:00'),
  ('609f9c49-a8c3-4e8a-a186-e1290f9d455a', 'Solid Waste Management & Materials Recovery Facility', 'Environment & Sanitation', 'Upgrade of the Dao materials recovery facility and expansion of segregated waste collection routes.', 'Dao', '2026', 20000000, 20000000, 14000000, '29 submissions citywide citing irregular garbage collection and requesting expanded segregated pickup routes.', 'Funded in full; collection route expansion is live in 8 of 15 barangays with the remainder scheduled for rollout by Q4.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-18T09:00:00+08:00', '2026-07-22T09:00:00+08:00'),
  ('d89f323b-8613-4387-9ce6-485270e56edd', 'Coastal Cleanup & Mangrove Rehabilitation', 'Environment & Sanitation', 'Community-based coastal cleanup drives and mangrove replanting along the Tiptip shoreline.', 'Tiptip', '2026', 7000000, null, null, null, null, false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-02-05T09:00:00+08:00', '2026-02-05T09:00:00+08:00'),
  ('3299109a-7c86-453b-a8c7-c01787a1cf4f', 'Tourism Development & Local Livelihood Training', 'Livelihood & Tourism', 'Signage, minor site improvements at city heritage/tourism spots, and livelihood skills training for local vendors and guides.', null, '2026', 15000000, 12000000, 12000000, '17 submissions supporting livelihood training in particular over signage/site improvements.', 'Funded at 12M with the allocation weighted toward livelihood training batches rather than signage, directly reflecting submission feedback; fully disbursed.', true, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-20T09:00:00+08:00', '2026-06-28T09:00:00+08:00'),
  ('48b30c76-9beb-47c5-865e-af3e51af51a2', 'General Administration & E-Governance Systems Upgrade', 'General Administration', 'IT infrastructure and business-permit system upgrades for city hall offices.', null, '2026', 20000000, 20000000, 18000000, '3 submissions, all general in nature; this line item received minimal citizen input compared to service-delivery categories.', 'Funded at the routine administrative level; not materially shaped by citizen submissions, which were sparse for this category.', false, '[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]', '2026-01-12T09:00:00+08:00', '2026-07-01T09:00:00+08:00')
on conflict (id) do nothing;

insert into public.tagbilaran_submissions
  (id, category_id, barangay, input_text, priority_rank, submitted_at)
values
  ('a759f44e-192d-479c-bdc9-ec0d8593fe1a', 'a9b5cc2e-093f-4a33-83b5-e65ab352547a', 'Dao', 'Ang dalan padulong sa Dao market puno na og lubak, grabe kabuho pag ulan. Palihug prayoridad-a ni.', 5, '2026-02-03T08:12:00+08:00'),
  ('95af865d-acae-4c27-9a16-38f761070aa6', 'a9b5cc2e-093f-4a33-83b5-e65ab352547a', 'Cogon', 'The road near the Cogon barangay hall floods and cracks every rainy season. Tricycle drivers keep damaging their vehicles on the potholes.', 5, '2026-02-05T14:20:00+08:00'),
  ('756bd544-a487-40ce-8280-b9e8fac75357', 'a9b5cc2e-093f-4a33-83b5-e65ab352547a', 'Manga', 'Please include the Manga side street near the elementary school, it''s dangerous for kids walking to school.', 4, '2026-02-10T09:45:00+08:00'),
  ('3b2a65b8-aa12-4d80-81e4-587320d9f9c6', '45119c04-ace9-43e7-ab23-dc4a2d1ce5ed', 'Booy', 'Nasira na sad ang bahin sa dalan tapad sa dagat human sa bagyo. Kahadlok mi nga mahulog ang balay kung dili ni ayohon dayon.', 5, '2026-01-25T07:30:00+08:00'),
  ('f7ca9b36-c2ce-4165-a570-4aad9126110d', '45119c04-ace9-43e7-ab23-dc4a2d1ce5ed', 'Booy', 'Our seawall section has been cracking for two years now. Storm surge already reached three houses last habagat season.', 5, '2026-01-28T16:00:00+08:00'),
  ('39c54759-7623-481e-a1f8-fdf9b5c45ac1', '45119c04-ace9-43e7-ab23-dc4a2d1ce5ed', 'Booy', 'Please prioritize this before the next storm season, not after another one damages more houses.', 5, '2026-02-01T10:15:00+08:00'),
  ('e652406a-05f6-4f2e-837b-2d1997b878b0', '25e1d0fa-86ee-4227-80fa-2d1146140982', 'Dampas', 'Every time it rains hard the canal near the covered court overflows into our street. This has been an issue for years.', 5, '2026-02-08T11:00:00+08:00'),
  ('ae653f74-7ff8-4a20-8799-f3629068e731', '25e1d0fa-86ee-4227-80fa-2d1146140982', 'Dampas', 'Naay basura nga nagbara sa kanal, apil unta og desilting dili lang box culvert.', 4, '2026-02-12T13:20:00+08:00'),
  ('eadfae75-78f4-4498-99db-be6c09d78942', '25e1d0fa-86ee-4227-80fa-2d1146140982', 'Dampas', 'Flooding reaches ankle-deep in front of our sari-sari store almost every month during rainy season.', 5, '2026-02-14T09:00:00+08:00'),
  ('dd697d4d-7452-4bbf-bd01-c8e9071af81d', '396b6890-fa1d-4609-bb54-177a28e060b7', 'Ubujan', 'Grabe ang linya sa Ubujan health station, palugsan pa unta ang mga tambal ug equipment.', 4, '2026-01-30T08:00:00+08:00'),
  ('ab3cfbb8-84e9-43d1-99b0-68afb90f578b', '396b6890-fa1d-4609-bb54-177a28e060b7', 'San Isidro', 'The San Isidro health station has no working vaccine refrigerator, we have to travel to the main City Health Office.', 5, '2026-02-02T10:30:00+08:00'),
  ('c3bd3005-6490-4bf6-8c4b-1e7f8a602ff2', '396b6890-fa1d-4609-bb54-177a28e060b7', 'Taloto', 'Waiting times are very long even for simple checkups. More staff or better scheduling would help a lot.', 3, '2026-02-06T15:00:00+08:00'),
  ('f98ca28f-1cbe-494f-bacc-c88b79544a3f', '396b6890-fa1d-4609-bb54-177a28e060b7', 'Cabawan', 'Please prioritize equipment for maternal checkups, several pregnant residents here travel far for basic prenatal care.', 4, '2026-02-11T09:00:00+08:00'),
  ('43ba518e-5d0b-45df-a4d5-e62f5c722e96', '9e069057-f075-4342-86f7-9bb418536743', 'Taloto', 'Ang atop sa classroom sa among school kay tinapasan na, mo agas ang tubig ug mabasa ang mga bata.', 5, '2026-01-29T08:20:00+08:00'),
  ('fcc9d374-4c01-4912-b0de-6a70968dfd93', '9e069057-f075-4342-86f7-9bb418536743', 'Poblacion III', 'Our school has 55 students in one classroom because there aren''t enough rooms. Please build more classrooms.', 5, '2026-02-04T11:00:00+08:00'),
  ('72e7cc8c-d412-470b-bbcd-67a18fda9511', '9e069057-f075-4342-86f7-9bb418536743', 'Taloto', 'The ceiling boards are falling apart in two classrooms. It''s a safety hazard for the kids.', 5, '2026-02-09T14:00:00+08:00'),
  ('693ca371-d708-4da8-8b8d-66827f117e1d', 'cef0f27d-25bb-4a4c-a96c-2840bc2f0963', 'Poblacion II', 'A youth center would be great for our barangay, there''s nowhere for the kids to play sports safely.', 3, '2026-02-15T09:00:00+08:00'),
  ('6c898bc2-5387-4a22-812f-047f84de5d74', 'cef0f27d-25bb-4a4c-a96c-2840bc2f0963', 'Poblacion II', 'Support this, but the road repair near the market is more urgent for us right now.', 2, '2026-02-18T10:00:00+08:00'),
  ('ea1a1ac4-dd2e-4f25-be83-5acd64f56dea', '87383fc3-d038-4caf-b2a2-03fbfe215adf', 'Poblacion I', 'Please release the senior citizen pension more often, quarterly is too long a wait for many of our lolo and lola.', 5, '2026-01-27T08:00:00+08:00'),
  ('0727f70f-3dcb-480c-909d-20cc9419ebcf', '87383fc3-d038-4caf-b2a2-03fbfe215adf', 'Mansasa', 'Sakto ra ang tabang pero dugay kaayo mo abot, palihug pa dali-a ang pag release.', 5, '2026-01-31T09:00:00+08:00'),
  ('ae9e0772-e2d3-4281-b12e-61c300c4aca3', '87383fc3-d038-4caf-b2a2-03fbfe215adf', 'Dao', 'There are still some indigent families in our barangay who aren''t in the master list. Please expand coverage.', 4, '2026-02-07T13:00:00+08:00'),
  ('3cbf572a-bf04-4ba8-a8f8-05c798c5524b', '6fd07b28-a692-4e26-9c5f-bbcb26e94547', 'Booy', 'We need a working early-warning siren, our old one has been broken since 2024.', 5, '2026-01-26T07:00:00+08:00'),
  ('8198ad63-cd43-4fc6-a674-536eb259ca8d', '6fd07b28-a692-4e26-9c5f-bbcb26e94547', 'Tiptip', 'Please prioritize flood early-warning for our area, we get very little advance notice before water rises.', 5, '2026-02-02T09:00:00+08:00'),
  ('c7da12da-3528-413e-bbb1-b6c7a0cf1793', '6fd07b28-a692-4e26-9c5f-bbcb26e94547', 'Dao', 'Our evacuation center has no generator, we were in the dark during the last brownout while sheltering.', 4, '2026-02-13T15:00:00+08:00'),
  ('c90b528e-5228-4713-b75a-5c131a3392ec', '24fbab6f-da09-433d-8330-f64ea891f838', 'Poblacion I', 'CCTV would help with the recent snatching incidents near the plaza area.', 3, '2026-02-16T10:00:00+08:00'),
  ('5353bd98-58fc-424b-b104-136c26eb2e90', '24fbab6f-da09-433d-8330-f64ea891f838', 'Poblacion I', 'I''d rather this budget go to better street lighting first, cameras alone won''t prevent incidents at night.', 2, '2026-02-19T11:00:00+08:00'),
  ('6ae6d319-a320-4837-a89e-9ff89aa6c5e0', '609f9c49-a8c3-4e8a-a186-e1290f9d455a', 'Dao', 'Garbage collection skips our street sometimes, trash piles up for days especially on weekends.', 4, '2026-01-30T09:00:00+08:00'),
  ('48b83250-ab32-4fd4-9ef5-11511697a7e0', '609f9c49-a8c3-4e8a-a186-e1290f9d455a', 'Cogon', 'Palihug apila ang among barangay sa segregated collection, kanunay ra nasagol ang basura.', 3, '2026-02-04T13:00:00+08:00'),
  ('aeb0cc37-8de3-47d8-9cc1-a7aaf131965e', '609f9c49-a8c3-4e8a-a186-e1290f9d455a', 'Manga', 'The materials recovery facility upgrade is a good idea, please make sure collection routes reach the interior streets too.', 3, '2026-02-10T08:00:00+08:00'),
  ('1db19673-e0ce-4648-8268-1e44fe2867cc', '3299109a-7c86-453b-a8c7-c01787a1cf4f', 'Poblacion III', 'Livelihood training for tour guides and vendors would help more directly than new signage right now.', 4, '2026-02-05T09:00:00+08:00'),
  ('6a3074f6-da36-42a7-ba18-2b8927d3517a', '3299109a-7c86-453b-a8c7-c01787a1cf4f', 'Poblacion I', 'Please include basic business skills training, not just tour guiding, for small vendors near the plaza.', 3, '2026-02-11T10:00:00+08:00'),
  ('0e880fc6-1ddb-4da4-9612-d18068e07ae6', '48b30c76-9beb-47c5-865e-af3e51af51a2', 'Poblacion II', 'The business permit renewal process took over a week last time, an online system would really help.', 3, '2026-02-12T09:00:00+08:00')
on conflict (id) do nothing;
