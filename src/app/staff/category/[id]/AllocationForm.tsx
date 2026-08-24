"use client";

import { useActionState } from "react";
import { BudgetCategory } from "@/lib/types";
import { saveAllocation, AllocationFormState } from "./actions";

export function AllocationForm({ category }: { category: BudgetCategory }) {
  const action = saveAllocation.bind(null, category.id);
  const [state, formAction, pending] = useActionState<AllocationFormState, FormData>(action, {
    ok: false,
  });

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <div className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{state.error}</div>
      )}
      {state.ok && (
        <div className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-700">
          Saved. Public pages have been updated.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="final_amount" className="block text-sm font-medium text-slate-700">
            Final allocation (PHP)
          </label>
          <input
            id="final_amount"
            name="final_amount"
            type="number"
            min={0}
            step={1}
            defaultValue={category.final_amount ?? ""}
            placeholder="Leave blank if not yet decided"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="actual_spent" className="block text-sm font-medium text-slate-700">
            Actual spent so far (PHP)
          </label>
          <input
            id="actual_spent"
            name="actual_spent"
            type="number"
            min={0}
            step={1}
            defaultValue={category.actual_spent ?? ""}
            placeholder="Leave blank if not yet tracked"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="citizen_input_summary" className="block text-sm font-medium text-slate-700">
          Citizen input summary
        </label>
        <textarea
          id="citizen_input_summary"
          name="citizen_input_summary"
          rows={3}
          defaultValue={category.citizen_input_summary ?? ""}
          placeholder="Summarize what residents said about this category (volume, common themes, most-cited barangays)..."
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="decision_notes" className="block text-sm font-medium text-slate-700">
          Decision notes
        </label>
        <textarea
          id="decision_notes"
          name="decision_notes"
          rows={3}
          defaultValue={category.decision_notes ?? ""}
          placeholder="Explain how the final amount was reached, and whether/how citizen input factored in..."
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="input_influenced_decision"
          name="input_influenced_decision"
          type="checkbox"
          defaultChecked={category.input_influenced_decision}
          className="h-4 w-4 rounded border-slate-300 text-amber-700 focus:ring-amber-600"
        />
        <label htmlFor="input_influenced_decision" className="text-sm text-slate-700">
          Citizen input clearly influenced this decision
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save allocation"}
      </button>
    </form>
  );
}
