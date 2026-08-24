"use server";

import { revalidatePath } from "next/cache";
import { createSubmission } from "@/lib/store";
import { BARANGAYS } from "@/lib/barangays";

export interface SubmitState {
  ok: boolean;
  error?: string;
}

export async function submitPriorityInput(
  categoryId: string,
  _prev: SubmitState,
  formData: FormData
): Promise<SubmitState> {
  const barangay = String(formData.get("barangay") || "");
  const inputText = String(formData.get("input_text") || "").trim();
  const priorityRank = Number(formData.get("priority_rank"));

  if (!BARANGAYS.includes(barangay as (typeof BARANGAYS)[number])) {
    return { ok: false, error: "Please select a valid barangay." };
  }
  if (!inputText) {
    return { ok: false, error: "Please add a comment describing your priority." };
  }
  if (!Number.isInteger(priorityRank) || priorityRank < 1 || priorityRank > 5) {
    return { ok: false, error: "Priority ranking must be between 1 and 5." };
  }

  await createSubmission({
    category_id: categoryId,
    barangay,
    input_text: inputText,
    priority_rank: priorityRank,
  });

  revalidatePath(`/category/${categoryId}`);
  revalidatePath("/dashboard");
  return { ok: true };
}
