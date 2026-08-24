export type Sector =
  | "Infrastructure & Public Works"
  | "Health Services"
  | "Education & Youth Development"
  | "Social Welfare Services"
  | "Public Safety & Disaster Risk Reduction"
  | "Environment & Sanitation"
  | "Livelihood & Tourism"
  | "General Administration";

export const SECTORS: Sector[] = [
  "Infrastructure & Public Works",
  "Health Services",
  "Education & Youth Development",
  "Social Welfare Services",
  "Public Safety & Disaster Risk Reduction",
  "Environment & Sanitation",
  "Livelihood & Tourism",
  "General Administration",
];

export interface BudgetCategory {
  id: string;
  name: string;
  sector: Sector;
  description: string;
  area: string | null; // barangay name, or null for citywide
  fiscal_year: string;
  proposed_amount: number;
  final_amount: number | null;
  actual_spent: number | null;
  citizen_input_summary: string | null;
  decision_notes: string | null;
  input_influenced_decision: boolean;
  data_source: string;
  created_at: string;
  updated_at: string;
}

export interface NewSubmission {
  category_id: string;
  barangay: string;
  input_text: string;
  priority_rank: number; // 1 (low priority) to 5 (high priority)
}

export interface Submission extends NewSubmission {
  id: string;
  submitted_at: string;
}

export interface AllocationUpdate {
  final_amount: number | null;
  actual_spent: number | null;
  citizen_input_summary: string | null;
  decision_notes: string | null;
  input_influenced_decision: boolean;
}

export interface PublicStats {
  totalCategories: number;
  totalSubmissions: number;
  totalProposed: number;
  totalFinal: number;
  totalSpent: number;
  totalUnspent: number;
  categoriesWithFinalAmount: number;
  categoriesInfluencedByInput: number;
  barangaysRepresented: number;
}
