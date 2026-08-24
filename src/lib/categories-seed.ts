import { BudgetCategory } from "./types";

const SOURCE_TAG = "[PLACEHOLDER - VERIFY WITH CITY BUDGET OFFICER]";

/**
 * Placeholder FY2026 Tagbilaran City budget line items. Amounts, project
 * scopes, decision notes, and utilization figures are illustrative only —
 * modeled on the kinds of line items a Philippine 4th-5th class city budget
 * plausibly carries (infrastructure, health, education, social welfare,
 * DRRM, environment, tourism/livelihood, general admin), not sourced from an
 * actual City of Tagbilaran budget document. Every row is tagged with
 * data_source so this is visible in the UI, not just in code.
 */
export const CATEGORIES_SEED: BudgetCategory[] = [
  {
    id: "a9b5cc2e-093f-4a33-83b5-e65ab352547a",
    name: "Citywide Road Rehabilitation Program",
    sector: "Infrastructure & Public Works",
    description:
      "Asphalt overlay and concrete repair of priority city roads showing heavy deterioration, selected from barangay road-condition reports submitted in early 2026.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 85_000_000,
    final_amount: 78_000_000,
    actual_spent: 52_000_000,
    citizen_input_summary:
      "127 submissions across 11 barangays; road condition and flooding on access roads were the most-cited concern, ranked highest priority by residents in Dao, Cogon, and Manga.",
    decision_notes:
      "Funded near the proposed level; two lowest-traffic segments originally scoped were deferred to FY2027 after review with City Engineering. Disbursement is phased by quarter, which is why spend-to-date trails the final allocation midway through the fiscal year.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-12T09:00:00+08:00",
    updated_at: "2026-07-05T14:30:00+08:00",
  },
  {
    id: "45119c04-ace9-43e7-ab23-dc4a2d1ce5ed",
    name: "Booy Coastal Road & Seawall Improvement",
    sector: "Infrastructure & Public Works",
    description:
      "Reinforcement of the coastal road shoulder and seawall segment in Booy exposed to storm-surge erosion during the habagat season.",
    area: "Booy",
    fiscal_year: "2026",
    proposed_amount: 22_000_000,
    final_amount: 22_000_000,
    actual_spent: 22_000_000,
    citizen_input_summary:
      "18 submissions from Booy residents, nearly all ranking this as their top priority after storm damage in late 2025.",
    decision_notes:
      "Approved at the full requested amount and completed ahead of the 2026 habagat season given the safety urgency residents raised.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-12T09:00:00+08:00",
    updated_at: "2026-06-20T11:00:00+08:00",
  },
  {
    id: "25e1d0fa-86ee-4227-80fa-2d1146140982",
    name: "Drainage & Flood Control Upgrade",
    sector: "Infrastructure & Public Works",
    description:
      "Box culvert replacement and canal desilting along the Dampas drainage line, a recurring flood point during heavy rains.",
    area: "Dampas",
    fiscal_year: "2026",
    proposed_amount: 30_000_000,
    final_amount: 18_000_000,
    actual_spent: 6_000_000,
    citizen_input_summary:
      "22 submissions from Dampas and neighboring areas describing repeated flooding; ranked as a high priority by respondents.",
    decision_notes:
      "Cut to 18M citywide due to overall capital budget constraints this fiscal year; only the most severe culvert section was retained in scope. Work has not progressed past initial site clearing, which the City Engineering Office attributes to right-of-way negotiations with affected lot owners — this is flagged on the public dashboard as a significant underutilization case.",
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-01-15T09:00:00+08:00",
    updated_at: "2026-07-30T10:00:00+08:00",
  },
  {
    id: "396b6890-fa1d-4609-bb54-177a28e060b7",
    name: "City Health Office Modernization & Rural Health Unit Upgrades",
    sector: "Health Services",
    description:
      "Equipment upgrades and minor renovation across the City Health Office and barangay health stations, including cold-chain storage for vaccines.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 40_000_000,
    final_amount: 40_000_000,
    actual_spent: 34_000_000,
    citizen_input_summary:
      "64 submissions citywide; long wait times and limited equipment at barangay health stations were recurring comments, especially from Ubujan and San Isidro.",
    decision_notes:
      "Funded in full. Equipment procurement is largely complete; remaining balance is allocated to the last delivery batch expected before fiscal year-end.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-12T09:00:00+08:00",
    updated_at: "2026-07-18T09:00:00+08:00",
  },
  {
    id: "9ee9af86-a603-477c-a8ba-5c216c00ee28",
    name: "Barangay Health Station Expansion - Cabawan",
    sector: "Health Services",
    description:
      "Construction of an additional consultation room and expanded waiting area at the Cabawan barangay health station.",
    area: "Cabawan",
    fiscal_year: "2026",
    proposed_amount: 8_000_000,
    final_amount: null,
    actual_spent: null,
    citizen_input_summary: null,
    decision_notes: null,
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-02-01T09:00:00+08:00",
    updated_at: "2026-02-01T09:00:00+08:00",
  },
  {
    id: "9e069057-f075-4342-86f7-9bb418536743",
    name: "Public School Building Repair & Classroom Construction",
    sector: "Education & Youth Development",
    description:
      "Roof and structural repair of aging classroom buildings plus construction of additional classrooms at overcrowded city-run elementary schools.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 35_000_000,
    final_amount: 30_000_000,
    actual_spent: 30_000_000,
    citizen_input_summary:
      "41 submissions, largely from parents in Taloto and Poblacion III citing classroom overcrowding and leaking roofs during rainy season.",
    decision_notes:
      "Funded at 30M after prioritizing the three schools with the most urgent structural reports; fully disbursed and construction completed before the current school year began.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-14T09:00:00+08:00",
    updated_at: "2026-06-01T09:00:00+08:00",
  },
  {
    id: "cef0f27d-25bb-4a4c-a96c-2840bc2f0963",
    name: "Youth Sports & Skills Training Center",
    sector: "Education & Youth Development",
    description:
      "Proposed multi-purpose youth center in Poblacion II offering sports facilities and short-course skills training for out-of-school youth.",
    area: "Poblacion II",
    fiscal_year: "2026",
    proposed_amount: 12_000_000,
    final_amount: 5_000_000,
    actual_spent: 0,
    citizen_input_summary:
      "9 submissions expressing general support, but volume was low compared to other categories this cycle.",
    decision_notes:
      "Reduced to a feasibility-and-design-only allocation (5M) pending a fuller cost-benefit review; construction was not started this fiscal year, which is why spend-to-date is zero against the reduced allocation.",
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-01-20T09:00:00+08:00",
    updated_at: "2026-05-10T09:00:00+08:00",
  },
  {
    id: "87383fc3-d038-4caf-b2a2-03fbfe215adf",
    name: "Social Pension & Assistance to Indigent Families",
    sector: "Social Welfare Services",
    description:
      "Cash assistance and social pension top-ups administered through the City Social Welfare and Development Office for senior citizens and indigent households.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 25_000_000,
    final_amount: 25_000_000,
    actual_spent: 23_000_000,
    citizen_input_summary:
      "53 submissions citywide requesting expanded coverage and faster release schedules.",
    decision_notes:
      "Funded in full; release schedule was moved from quarterly to bimonthly in direct response to submissions requesting faster disbursement.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-12T09:00:00+08:00",
    updated_at: "2026-07-25T09:00:00+08:00",
  },
  {
    id: "077af9d4-a8d6-4033-8b54-4fd6a45f0e9e",
    name: "Day Care Center Rehabilitation - Mansasa",
    sector: "Social Welfare Services",
    description:
      "Repair and furniture replacement for the Mansasa barangay day care center serving pre-school-age children.",
    area: "Mansasa",
    fiscal_year: "2026",
    proposed_amount: 6_000_000,
    final_amount: null,
    actual_spent: null,
    citizen_input_summary: null,
    decision_notes: null,
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-02-03T09:00:00+08:00",
    updated_at: "2026-02-03T09:00:00+08:00",
  },
  {
    id: "6fd07b28-a692-4e26-9c5f-bbcb26e94547",
    name: "Barangay Disaster Risk Reduction & Management Equipment",
    sector: "Public Safety & Disaster Risk Reduction",
    description:
      "Early-warning sirens, rescue equipment, and evacuation-center generator sets distributed across flood- and storm-prone barangays.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 18_000_000,
    final_amount: 18_000_000,
    actual_spent: 10_000_000,
    citizen_input_summary:
      "36 submissions, concentrated in coastal and low-lying barangays (Booy, Dao, Tiptip) requesting better flood early-warning systems.",
    decision_notes:
      "Funded in full; equipment procurement is ahead of last year's pace but not yet complete, with the remaining batch scheduled for delivery before the next storm season.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-16T09:00:00+08:00",
    updated_at: "2026-07-10T09:00:00+08:00",
  },
  {
    id: "24fbab6f-da09-433d-8330-f64ea891f838",
    name: "CCTV & Public Safety Surveillance Expansion",
    sector: "Public Safety & Disaster Risk Reduction",
    description:
      "Additional CCTV coverage along Poblacion I commercial streets and public plazas.",
    area: "Poblacion I",
    fiscal_year: "2026",
    proposed_amount: 10_000_000,
    final_amount: 4_000_000,
    actual_spent: 4_000_000,
    citizen_input_summary:
      "7 submissions, mixed support — some residents raised privacy questions alongside safety requests.",
    decision_notes:
      "Scaled down to a single-phase pilot along two streets rather than the full commercial district originally proposed, given the limited submission volume and budget competition from higher-priority DRRM equipment.",
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-01-22T09:00:00+08:00",
    updated_at: "2026-05-15T09:00:00+08:00",
  },
  {
    id: "609f9c49-a8c3-4e8a-a186-e1290f9d455a",
    name: "Solid Waste Management & Materials Recovery Facility",
    sector: "Environment & Sanitation",
    description:
      "Upgrade of the Dao materials recovery facility and expansion of segregated waste collection routes.",
    area: "Dao",
    fiscal_year: "2026",
    proposed_amount: 20_000_000,
    final_amount: 20_000_000,
    actual_spent: 14_000_000,
    citizen_input_summary:
      "29 submissions citywide citing irregular garbage collection and requesting expanded segregated pickup routes.",
    decision_notes:
      "Funded in full; collection route expansion is live in 8 of 15 barangays with the remainder scheduled for rollout by Q4.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-18T09:00:00+08:00",
    updated_at: "2026-07-22T09:00:00+08:00",
  },
  {
    id: "d89f323b-8613-4387-9ce6-485270e56edd",
    name: "Coastal Cleanup & Mangrove Rehabilitation",
    sector: "Environment & Sanitation",
    description:
      "Community-based coastal cleanup drives and mangrove replanting along the Tiptip shoreline.",
    area: "Tiptip",
    fiscal_year: "2026",
    proposed_amount: 7_000_000,
    final_amount: null,
    actual_spent: null,
    citizen_input_summary: null,
    decision_notes: null,
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-02-05T09:00:00+08:00",
    updated_at: "2026-02-05T09:00:00+08:00",
  },
  {
    id: "3299109a-7c86-453b-a8c7-c01787a1cf4f",
    name: "Tourism Development & Local Livelihood Training",
    sector: "Livelihood & Tourism",
    description:
      "Signage, minor site improvements at city heritage/tourism spots, and livelihood skills training for local vendors and guides.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 15_000_000,
    final_amount: 12_000_000,
    actual_spent: 12_000_000,
    citizen_input_summary:
      "17 submissions supporting livelihood training in particular over signage/site improvements.",
    decision_notes:
      "Funded at 12M with the allocation weighted toward livelihood training batches rather than signage, directly reflecting submission feedback; fully disbursed.",
    input_influenced_decision: true,
    data_source: SOURCE_TAG,
    created_at: "2026-01-20T09:00:00+08:00",
    updated_at: "2026-06-28T09:00:00+08:00",
  },
  {
    id: "48b30c76-9beb-47c5-865e-af3e51af51a2",
    name: "General Administration & E-Governance Systems Upgrade",
    sector: "General Administration",
    description:
      "IT infrastructure and business-permit system upgrades for city hall offices.",
    area: null,
    fiscal_year: "2026",
    proposed_amount: 20_000_000,
    final_amount: 20_000_000,
    actual_spent: 18_000_000,
    citizen_input_summary:
      "3 submissions, all general in nature; this line item received minimal citizen input compared to service-delivery categories.",
    decision_notes:
      "Funded at the routine administrative level; not materially shaped by citizen submissions, which were sparse for this category.",
    input_influenced_decision: false,
    data_source: SOURCE_TAG,
    created_at: "2026-01-12T09:00:00+08:00",
    updated_at: "2026-07-01T09:00:00+08:00",
  },
];
