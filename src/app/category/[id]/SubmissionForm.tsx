"use client";

import { useActionState } from "react";
import { BARANGAYS } from "@/lib/barangays";
import { submitPriorityInput, SubmitState } from "./actions";

export function SubmissionForm({ categoryId }: { categoryId: string }) {
  const action = submitPriorityInput.bind(null, categoryId);
  const [state, formAction, pending] = useActionState<SubmitState, FormData>(action, {
    ok: false,
  });

  if (state.ok) {
    return (
      <div className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-800">
        Thank you — your priority input has been recorded for this category.
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{state.error}</div>
      )}
      <div>
        <label htmlFor="barangay" className="block text-sm font-medium text-slate-700">
          Your barangay
        </label>
        <select
          id="barangay"
          name="barangay"
          required
          defaultValue=""
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        >
          <option value="" disabled>
            Select barangay
          </option>
          {BARANGAYS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="priority_rank" className="block text-sm font-medium text-slate-700">
          How high a priority is this for you?
        </label>
        <select
          id="priority_rank"
          name="priority_rank"
          required
          defaultValue="3"
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        >
          <option value="5">5 — Highest priority</option>
          <option value="4">4 — High priority</option>
          <option value="3">3 — Moderate priority</option>
          <option value="2">2 — Low priority</option>
          <option value="1">1 — Lowest priority</option>
        </select>
      </div>
      <div>
        <label htmlFor="input_text" className="block text-sm font-medium text-slate-700">
          Tell us why (in English, Bisaya, or Filipino)
        </label>
        <textarea
          id="input_text"
          name="input_text"
          required
          rows={4}
          placeholder="Describe the issue or need in your area..."
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Submit priority input"}
      </button>
    </form>
  );
}
