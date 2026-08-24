import { notFound } from "next/navigation";
import Link from "next/link";
import { requireStaffSession } from "@/lib/staff-auth";
import { getCategoryById, listSubmissionsForCategory } from "@/lib/store";
import { formatPHP, formatDate } from "@/lib/format";
import { AllocationForm } from "./AllocationForm";

export default async function StaffCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaffSession();
  const { id } = await params;
  const category = await getCategoryById(id);
  if (!category) notFound();

  const submissions = await listSubmissionsForCategory(id);
  const byRank = [...submissions].sort((a, b) => b.priority_rank - a.priority_rank);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/staff" className="text-sm font-medium text-amber-700 hover:underline">
        ← Back to panel
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-slate-900">{category.name}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {category.sector} · {category.area ?? "Citywide"} · FY{category.fiscal_year}
      </p>
      <p className="mt-2 text-sm text-slate-600">{category.description}</p>
      <p className="mt-2 text-sm text-slate-700">
        Proposed amount: <span className="font-semibold">{formatPHP(category.proposed_amount)}</span>
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Record allocation & outcome</h2>
          <div className="mt-4">
            <AllocationForm category={category} />
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Resident submissions ({submissions.length})
          </h2>
          <p className="mt-1 text-xs text-slate-500">Sorted by priority ranking, highest first.</p>
          <div className="mt-4 max-h-[36rem] space-y-3 overflow-y-auto pr-1">
            {byRank.length === 0 && (
              <p className="text-sm text-slate-500">No submissions yet for this category.</p>
            )}
            {byRank.map((s) => (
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
