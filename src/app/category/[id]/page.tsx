import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryById, listSubmissionsForCategory } from "@/lib/store";
import { formatPHP, formatDate } from "@/lib/format";
import { SubmissionForm } from "./SubmissionForm";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await getCategoryById(id);
  if (!category) notFound();

  const submissions = await listSubmissionsForCategory(id);
  const decided = category.final_amount !== null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/" className="text-sm font-medium text-amber-700 hover:underline">
        ← Back to all categories
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            {category.sector}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">{category.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {category.area ?? "Citywide"} · FY{category.fiscal_year}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            decided ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {decided ? "Decided" : "Pending decision"}
        </span>
      </div>

      <p className="mt-4 text-slate-700">{category.description}</p>
      <p className="mt-2 text-xs text-slate-400">Data source: {category.data_source}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Proposed</div>
          <div className="mt-1 text-xl font-bold text-slate-900">
            {formatPHP(category.proposed_amount)}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Final allocation</div>
          <div className="mt-1 text-xl font-bold text-slate-900">
            {formatPHP(category.final_amount)}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Actually spent</div>
          <div className="mt-1 text-xl font-bold text-slate-900">
            {formatPHP(category.actual_spent)}
          </div>
        </div>
      </div>

      {(category.citizen_input_summary || category.decision_notes) && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-900">How your input factored in</h2>
          {category.citizen_input_summary && (
            <p className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Citizen input summary: </span>
              {category.citizen_input_summary}
            </p>
          )}
          {category.decision_notes && (
            <p className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Decision notes: </span>
              {category.decision_notes}
            </p>
          )}
          <p className="mt-3 text-xs">
            {category.input_influenced_decision ? (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                Staff marked citizen input as a clear influence on this decision
              </span>
            ) : (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                Staff did not mark citizen input as a clear influence on this decision
              </span>
            )}
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Share your priority</h2>
          <p className="mt-1 text-sm text-slate-500">
            Rank this category and tell us why, tied to your barangay.
          </p>
          <div className="mt-4">
            <SubmissionForm categoryId={category.id} />
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Resident submissions ({submissions.length})
          </h2>
          <div className="mt-4 max-h-[32rem] space-y-3 overflow-y-auto pr-1">
            {submissions.length === 0 && (
              <p className="text-sm text-slate-500">No submissions yet for this category.</p>
            )}
            {submissions.map((s) => (
              <div key={s.id} className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{s.barangay}</span>
                  <span>{formatDate(s.submitted_at)}</span>
                </div>
                <p className="mt-1 text-sm text-slate-700">{s.input_text}</p>
                <div className="mt-1 text-xs text-amber-700">Priority: {s.priority_rank}/5</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
