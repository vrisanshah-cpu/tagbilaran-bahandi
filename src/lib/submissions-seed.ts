import { Submission } from "./types";

const ROAD_REHAB = "a9b5cc2e-093f-4a33-83b5-e65ab352547a";
const BOOY_SEAWALL = "45119c04-ace9-43e7-ab23-dc4a2d1ce5ed";
const DAMPAS_DRAINAGE = "25e1d0fa-86ee-4227-80fa-2d1146140982";
const HEALTH_MODERNIZATION = "396b6890-fa1d-4609-bb54-177a28e060b7";
const SCHOOL_REPAIR = "9e069057-f075-4342-86f7-9bb418536743";
const YOUTH_CENTER = "cef0f27d-25bb-4a4c-a96c-2840bc2f0963";
const SOCIAL_PENSION = "87383fc3-d038-4caf-b2a2-03fbfe215adf";
const DRRM_EQUIPMENT = "6fd07b28-a692-4e26-9c5f-bbcb26e94547";
const CCTV = "24fbab6f-da09-433d-8330-f64ea891f838";
const SOLID_WASTE = "609f9c49-a8c3-4e8a-a186-e1290f9d455a";
const TOURISM = "3299109a-7c86-453b-a8c7-c01787a1cf4f";
const GEN_ADMIN = "48b30c76-9beb-47c5-865e-af3e51af51a2";

/**
 * A representative sample of citizen submissions (not the full volume
 * described in each category's citizen_input_summary — those totals are
 * staff-entered aggregate figures for the demo, this is a realistic subset
 * of individual entries residents would actually see and staff would
 * scroll through).
 */
export const SUBMISSIONS_SEED: Submission[] = [
  {
    id: "a759f44e-192d-479c-bdc9-ec0d8593fe1a",
    category_id: ROAD_REHAB,
    barangay: "Dao",
    input_text:
      "Ang dalan padulong sa Dao market puno na og lubak, grabe kabuho pag ulan. Palihug prayoridad-a ni.",
    priority_rank: 5,
    submitted_at: "2026-02-03T08:12:00+08:00",
  },
  {
    id: "95af865d-acae-4c27-9a16-38f761070aa6",
    category_id: ROAD_REHAB,
    barangay: "Cogon",
    input_text:
      "The road near the Cogon barangay hall floods and cracks every rainy season. Tricycle drivers keep damaging their vehicles on the potholes.",
    priority_rank: 5,
    submitted_at: "2026-02-05T14:20:00+08:00",
  },
  {
    id: "756bd544-a487-40ce-8280-b9e8fac75357",
    category_id: ROAD_REHAB,
    barangay: "Manga",
    input_text: "Please include the Manga side street near the elementary school, it's dangerous for kids walking to school.",
    priority_rank: 4,
    submitted_at: "2026-02-10T09:45:00+08:00",
  },
  {
    id: "3b2a65b8-aa12-4d80-81e4-587320d9f9c6",
    category_id: BOOY_SEAWALL,
    barangay: "Booy",
    input_text:
      "Nasira na sad ang bahin sa dalan tapad sa dagat human sa bagyo. Kahadlok mi nga mahulog ang balay kung dili ni ayohon dayon.",
    priority_rank: 5,
    submitted_at: "2026-01-25T07:30:00+08:00",
  },
  {
    id: "f7ca9b36-c2ce-4165-a570-4aad9126110d",
    category_id: BOOY_SEAWALL,
    barangay: "Booy",
    input_text: "Our seawall section has been cracking for two years now. Storm surge already reached three houses last habagat season.",
    priority_rank: 5,
    submitted_at: "2026-01-28T16:00:00+08:00",
  },
  {
    id: "39c54759-7623-481e-a1f8-fdf9b5c45ac1",
    category_id: BOOY_SEAWALL,
    barangay: "Booy",
    input_text: "Please prioritize this before the next storm season, not after another one damages more houses.",
    priority_rank: 5,
    submitted_at: "2026-02-01T10:15:00+08:00",
  },
  {
    id: "e652406a-05f6-4f2e-837b-2d1997b878b0",
    category_id: DAMPAS_DRAINAGE,
    barangay: "Dampas",
    input_text: "Every time it rains hard the canal near the covered court overflows into our street. This has been an issue for years.",
    priority_rank: 5,
    submitted_at: "2026-02-08T11:00:00+08:00",
  },
  {
    id: "ae653f74-7ff8-4a20-8799-f3629068e731",
    category_id: DAMPAS_DRAINAGE,
    barangay: "Dampas",
    input_text: "Naay basura nga nagbara sa kanal, apil unta og desilting dili lang box culvert.",
    priority_rank: 4,
    submitted_at: "2026-02-12T13:20:00+08:00",
  },
  {
    id: "eadfae75-78f4-4498-99db-be6c09d78942",
    category_id: DAMPAS_DRAINAGE,
    barangay: "Dampas",
    input_text: "Flooding reaches ankle-deep in front of our sari-sari store almost every month during rainy season.",
    priority_rank: 5,
    submitted_at: "2026-02-14T09:00:00+08:00",
  },
  {
    id: "dd697d4d-7452-4bbf-bd01-c8e9071af81d",
    category_id: HEALTH_MODERNIZATION,
    barangay: "Ubujan",
    input_text: "Grabe ang linya sa Ubujan health station, palugsan pa unta ang mga tambal ug equipment.",
    priority_rank: 4,
    submitted_at: "2026-01-30T08:00:00+08:00",
  },
  {
    id: "ab3cfbb8-84e9-43d1-99b0-68afb90f578b",
    category_id: HEALTH_MODERNIZATION,
    barangay: "San Isidro",
    input_text: "The San Isidro health station has no working vaccine refrigerator, we have to travel to the main City Health Office.",
    priority_rank: 5,
    submitted_at: "2026-02-02T10:30:00+08:00",
  },
  {
    id: "c3bd3005-6490-4bf6-8c4b-1e7f8a602ff2",
    category_id: HEALTH_MODERNIZATION,
    barangay: "Taloto",
    input_text: "Waiting times are very long even for simple checkups. More staff or better scheduling would help a lot.",
    priority_rank: 3,
    submitted_at: "2026-02-06T15:00:00+08:00",
  },
  {
    id: "f98ca28f-1cbe-494f-bacc-c88b79544a3f",
    category_id: HEALTH_MODERNIZATION,
    barangay: "Cabawan",
    input_text: "Please prioritize equipment for maternal checkups, several pregnant residents here travel far for basic prenatal care.",
    priority_rank: 4,
    submitted_at: "2026-02-11T09:00:00+08:00",
  },
  {
    id: "43ba518e-5d0b-45df-a4d5-e62f5c722e96",
    category_id: SCHOOL_REPAIR,
    barangay: "Taloto",
    input_text: "Ang atop sa classroom sa among school kay tinapasan na, mo agas ang tubig ug mabasa ang mga bata.",
    priority_rank: 5,
    submitted_at: "2026-01-29T08:20:00+08:00",
  },
  {
    id: "fcc9d374-4c01-4912-b0de-6a70968dfd93",
    category_id: SCHOOL_REPAIR,
    barangay: "Poblacion III",
    input_text: "Our school has 55 students in one classroom because there aren't enough rooms. Please build more classrooms.",
    priority_rank: 5,
    submitted_at: "2026-02-04T11:00:00+08:00",
  },
  {
    id: "72e7cc8c-d412-470b-bbcd-67a18fda9511",
    category_id: SCHOOL_REPAIR,
    barangay: "Taloto",
    input_text: "The ceiling boards are falling apart in two classrooms. It's a safety hazard for the kids.",
    priority_rank: 5,
    submitted_at: "2026-02-09T14:00:00+08:00",
  },
  {
    id: "693ca371-d708-4da8-8b8d-66827f117e1d",
    category_id: YOUTH_CENTER,
    barangay: "Poblacion II",
    input_text: "A youth center would be great for our barangay, there's nowhere for the kids to play sports safely.",
    priority_rank: 3,
    submitted_at: "2026-02-15T09:00:00+08:00",
  },
  {
    id: "6c898bc2-5387-4a22-812f-047f84de5d74",
    category_id: YOUTH_CENTER,
    barangay: "Poblacion II",
    input_text: "Support this, but the road repair near the market is more urgent for us right now.",
    priority_rank: 2,
    submitted_at: "2026-02-18T10:00:00+08:00",
  },
  {
    id: "ea1a1ac4-dd2e-4f25-be83-5acd64f56dea",
    category_id: SOCIAL_PENSION,
    barangay: "Poblacion I",
    input_text: "Please release the senior citizen pension more often, quarterly is too long a wait for many of our lolo and lola.",
    priority_rank: 5,
    submitted_at: "2026-01-27T08:00:00+08:00",
  },
  {
    id: "0727f70f-3dcb-480c-909d-20cc9419ebcf",
    category_id: SOCIAL_PENSION,
    barangay: "Mansasa",
    input_text: "Sakto ra ang tabang pero dugay kaayo mo abot, palihug pa dali-a ang pag release.",
    priority_rank: 5,
    submitted_at: "2026-01-31T09:00:00+08:00",
  },
  {
    id: "ae9e0772-e2d3-4281-b12e-61c300c4aca3",
    category_id: SOCIAL_PENSION,
    barangay: "Dao",
    input_text: "There are still some indigent families in our barangay who aren't in the master list. Please expand coverage.",
    priority_rank: 4,
    submitted_at: "2026-02-07T13:00:00+08:00",
  },
  {
    id: "3cbf572a-bf04-4ba8-a8f8-05c798c5524b",
    category_id: DRRM_EQUIPMENT,
    barangay: "Booy",
    input_text: "We need a working early-warning siren, our old one has been broken since 2024.",
    priority_rank: 5,
    submitted_at: "2026-01-26T07:00:00+08:00",
  },
  {
    id: "8198ad63-cd43-4fc6-a674-536eb259ca8d",
    category_id: DRRM_EQUIPMENT,
    barangay: "Tiptip",
    input_text: "Please prioritize flood early-warning for our area, we get very little advance notice before water rises.",
    priority_rank: 5,
    submitted_at: "2026-02-02T09:00:00+08:00",
  },
  {
    id: "c7da12da-3528-413e-bbb1-b6c7a0cf1793",
    category_id: DRRM_EQUIPMENT,
    barangay: "Dao",
    input_text: "Our evacuation center has no generator, we were in the dark during the last brownout while sheltering.",
    priority_rank: 4,
    submitted_at: "2026-02-13T15:00:00+08:00",
  },
  {
    id: "c90b528e-5228-4713-b75a-5c131a3392ec",
    category_id: CCTV,
    barangay: "Poblacion I",
    input_text: "CCTV would help with the recent snatching incidents near the plaza area.",
    priority_rank: 3,
    submitted_at: "2026-02-16T10:00:00+08:00",
  },
  {
    id: "5353bd98-58fc-424b-b104-136c26eb2e90",
    category_id: CCTV,
    barangay: "Poblacion I",
    input_text: "I'd rather this budget go to better street lighting first, cameras alone won't prevent incidents at night.",
    priority_rank: 2,
    submitted_at: "2026-02-19T11:00:00+08:00",
  },
  {
    id: "6ae6d319-a320-4837-a89e-9ff89aa6c5e0",
    category_id: SOLID_WASTE,
    barangay: "Dao",
    input_text: "Garbage collection skips our street sometimes, trash piles up for days especially on weekends.",
    priority_rank: 4,
    submitted_at: "2026-01-30T09:00:00+08:00",
  },
  {
    id: "48b83250-ab32-4fd4-9ef5-11511697a7e0",
    category_id: SOLID_WASTE,
    barangay: "Cogon",
    input_text: "Palihug apila ang among barangay sa segregated collection, kanunay ra nasagol ang basura.",
    priority_rank: 3,
    submitted_at: "2026-02-04T13:00:00+08:00",
  },
  {
    id: "aeb0cc37-8de3-47d8-9cc1-a7aaf131965e",
    category_id: SOLID_WASTE,
    barangay: "Manga",
    input_text: "The materials recovery facility upgrade is a good idea, please make sure collection routes reach the interior streets too.",
    priority_rank: 3,
    submitted_at: "2026-02-10T08:00:00+08:00",
  },
  {
    id: "1db19673-e0ce-4648-8268-1e44fe2867cc",
    category_id: TOURISM,
    barangay: "Poblacion III",
    input_text: "Livelihood training for tour guides and vendors would help more directly than new signage right now.",
    priority_rank: 4,
    submitted_at: "2026-02-05T09:00:00+08:00",
  },
  {
    id: "6a3074f6-da36-42a7-ba18-2b8927d3517a",
    category_id: TOURISM,
    barangay: "Poblacion I",
    input_text: "Please include basic business skills training, not just tour guiding, for small vendors near the plaza.",
    priority_rank: 3,
    submitted_at: "2026-02-11T10:00:00+08:00",
  },
  {
    id: "0e880fc6-1ddb-4da4-9612-d18068e07ae6",
    category_id: GEN_ADMIN,
    barangay: "Poblacion II",
    input_text: "The business permit renewal process took over a week last time, an online system would really help.",
    priority_rank: 3,
    submitted_at: "2026-02-12T09:00:00+08:00",
  },
];
