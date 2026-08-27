import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { isSupabaseConfigured, supabase } from "./supabase";
import { isSupabaseAdminConfigured, supabaseAdmin } from "./supabase-admin";
import { CATEGORIES_SEED } from "./categories-seed";
import { SUBMISSIONS_SEED } from "./submissions-seed";
import {
  AllocationUpdate,
  BudgetCategory,
  NewSubmission,
  PublicStats,
  Submission,
} from "./types";

/**
 * File-backed JSON store used as a stand-in for Supabase until a real
 * project is connected. Every exported function here documents the
 * contract a real Supabase-backed implementation must preserve. Public
 * reads/inserts go through the anon-key client (src/lib/supabase.ts);
 * staff allocation edits go through the service-role admin client
 * (src/lib/supabase-admin.ts). Table names are prefixed `tagbilaran_`
 * since this app shares one Supabase project with other city civic-tech
 * demos — see supabase/migrations/0001_init.sql for the matching schema.
 */
const CATEGORIES_TABLE = "tagbilaran_budget_categories";
const SUBMISSIONS_TABLE = "tagbilaran_submissions";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

interface StoreShape {
  categories: BudgetCategory[];
  submissions: Submission[];
}

function readStore(): StoreShape {
  if (!fs.existsSync(DATA_FILE)) {
    const initial: StoreShape = {
      categories: CATEGORIES_SEED,
      submissions: SUBMISSIONS_SEED,
    };
    writeStore(initial);
    return initial;
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  const parsed = JSON.parse(raw) as StoreShape;
  if (!parsed.categories || parsed.categories.length === 0) {
    parsed.categories = CATEGORIES_SEED;
  }
  if (!parsed.submissions) {
    parsed.submissions = SUBMISSIONS_SEED;
  }
  return parsed;
}

function writeStore(store: StoreShape) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
}

export async function listCategories(): Promise<BudgetCategory[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(CATEGORIES_TABLE)
      .select("*")
      .order("sector", { ascending: true });
    if (error) throw error;
    return data as BudgetCategory[];
  }
  return [...readStore().categories].sort((a, b) => a.sector.localeCompare(b.sector));
}

export async function getCategoryById(id: string): Promise<BudgetCategory | undefined> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(CATEGORIES_TABLE)
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return (data as BudgetCategory) ?? undefined;
  }
  return readStore().categories.find((c) => c.id === id);
}

export async function listSubmissionsForCategory(categoryId: string): Promise<Submission[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(SUBMISSIONS_TABLE)
      .select("*")
      .eq("category_id", categoryId)
      .order("submitted_at", { ascending: false });
    if (error) throw error;
    return data as Submission[];
  }
  return readStore()
    .submissions.filter((s) => s.category_id === categoryId)
    .sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));
}

export async function listAllSubmissions(): Promise<Submission[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(SUBMISSIONS_TABLE)
      .select("*")
      .order("submitted_at", { ascending: false });
    if (error) throw error;
    return data as Submission[];
  }
  return [...readStore().submissions].sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));
}

export async function createSubmission(input: NewSubmission): Promise<Submission> {
  const record: Submission = {
    ...input,
    id: randomUUID(),
    submitted_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(SUBMISSIONS_TABLE)
      .insert(record)
      .select()
      .single();
    if (error) throw error;
    return data as Submission;
  }

  const store = readStore();
  store.submissions.unshift(record);
  writeStore(store);
  return record;
}

export async function updateAllocation(
  categoryId: string,
  input: AllocationUpdate
): Promise<BudgetCategory> {
  const updated_at = new Date().toISOString();

  if (isSupabaseAdminConfigured && supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from(CATEGORIES_TABLE)
      .update({ ...input, updated_at })
      .eq("id", categoryId)
      .select()
      .single();
    if (error) throw error;
    return data as BudgetCategory;
  }

  const store = readStore();
  const category = store.categories.find((c) => c.id === categoryId);
  if (!category) throw new Error("Category not found");
  Object.assign(category, input, { updated_at });
  writeStore(store);
  return category;
}

export async function getPublicStats(): Promise<PublicStats> {
  const [categories, submissions] = await Promise.all([listCategories(), listAllSubmissions()]);

  let totalProposed = 0;
  let totalFinal = 0;
  let totalSpent = 0;
  let categoriesWithFinalAmount = 0;
  let categoriesInfluencedByInput = 0;

  for (const category of categories) {
    totalProposed += category.proposed_amount;
    if (category.final_amount !== null) {
      totalFinal += category.final_amount;
      categoriesWithFinalAmount += 1;
    }
    if (category.actual_spent !== null) {
      totalSpent += category.actual_spent;
    }
    if (category.input_influenced_decision) {
      categoriesInfluencedByInput += 1;
    }
  }

  const barangaysRepresented = new Set(submissions.map((s) => s.barangay)).size;

  return {
    totalCategories: categories.length,
    totalSubmissions: submissions.length,
    totalProposed,
    totalFinal,
    totalSpent,
    totalUnspent: totalFinal - totalSpent,
    categoriesWithFinalAmount,
    categoriesInfluencedByInput,
    barangaysRepresented,
  };
}
