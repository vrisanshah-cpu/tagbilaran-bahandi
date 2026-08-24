"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/staff-auth";
import { updateAllocation } from "@/lib/store";

export interface AllocationFormState {
  ok: boolean;
  error?: string;
}

export async function saveAllocation(
  categoryId: string,
  _prev: AllocationFormState,
  formData: FormData
): Promise<AllocationFormState> {
  await requireStaffSession();

  const finalRaw = String(formData.get("final_amount") || "").trim();
  const spentRaw = String(formData.get("actual_spent") || "").trim();
  const citizenInputSummary = String(formData.get("citizen_input_summary") || "").trim();
  const decisionNotes = String(formData.get("decision_notes") || "").trim();
  const inputInfluencedDecision = formData.get("input_influenced_decision") === "on";

  const finalAmount = finalRaw === "" ? null : Number(finalRaw);
  const actualSpent = spentRaw === "" ? null : Number(spentRaw);

  if (finalAmount !== null && (!Number.isFinite(finalAmount) || finalAmount < 0)) {
    return { ok: false, error: "Final amount must be a non-negative number." };
  }
  if (actualSpent !== null && (!Number.isFinite(actualSpent) || actualSpent < 0)) {
    return { ok: false, error: "Actual spent must be a non-negative number." };
  }
  if (actualSpent !== null && finalAmount !== null && actualSpent > finalAmount) {
    return { ok: false, error: "Actual spent cannot exceed the final allocation." };
  }

  await updateAllocation(categoryId, {
    final_amount: finalAmount,
    actual_spent: actualSpent,
    citizen_input_summary: citizenInputSummary || null,
    decision_notes: decisionNotes || null,
    input_influenced_decision: inputInfluencedDecision,
  });

  revalidatePath(`/staff/category/${categoryId}`);
  revalidatePath(`/category/${categoryId}`);
  revalidatePath("/staff");
  revalidatePath("/");
  revalidatePath("/dashboard");

  return { ok: true };
}
