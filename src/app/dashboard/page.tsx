import Link from "next/link";
import { getPublicStats, listCategories } from "@/lib/store";
import { formatPHP } from "@/lib/format";
import { StatTile } from "@/components/StatTile";

// Render at request time, not build time: this app shares a remote
// Supabase project, so build-time data must never gate a deploy.
export const dynamic = "force-dynamic";

const UNDERUTILIZATION_THRESHOLD = 0.25;

export default async function DashboardPage() {
  const [stats, categories] = await Promise.all([getPublicStats(), listCategories()]);

  const decidedCategories = categories.filter((c) => c.final_amount !== null);
  const underutilized = decidedCategories
    .filter((c) => c.final_amount !== null && c.actual_spent !== null)
    .map((c) => {
      const unspent = c.final_amount! - c.actual_spent!;
      const unspentPct = c.final_amount! > 0 ? unspent / c.final_amount! : 0;
      return { category: c, unspent, unspentPct };
    })
    .filter((c) => c.unspentPct >= UNDERUTILIZATION_THRESHOLD)
    .sort((a, b) => b.unspent - a.unspent);

  const maxProposed = Math.max(...categories.map((c) => c.proposed_amount), 1);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Public budget impact dashboard
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        This page directly tracks Tagbilaran City&apos;s OGP commitment PHTAG0001 —
        underutilization happens when funds are allocated but not spent, or when citizen input
        isn&apos;t connected to the final decision. Both are visible below.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile label="Citizen submissions" value={String(stats.totalSubmissions)} />
        <StatTile
          label="Barangays represented"
          value={String(stats.barangaysRepresented)}
          hint="in citizen submissions"
        />
        <StatTile
          label="Decided categories"
          value={`${stats.categoriesWithFinalAmount} / ${stats.totalCategories}`}
        />
        <StatTile
          label="Influenced by citizen input"
          value={String(stats.categoriesInfluencedByInput)}
          tone="positive"
          hint="marked by staff"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile label="Total proposed" value={formatPHP(stats.totalProposed)} />
        <StatTile label="Total final allocation" value={formatPHP(stats.totalFinal)} />
        <StatTile label="Total actually spent" value={formatPHP(stats.totalSpent)} />
        <StatTile
          label="Total unspent (allocated, not spent)"
          value={formatPHP(stats.totalUnspent)}
          tone={stats.totalUnspent > 0 ? "warning" : "positive"}
        />
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">
          Underutilization flags ({underutilized.length})
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Decided categories where 25% or more of the final allocation has not yet been spent
          this fiscal year.
        </p>
        <div className="mt-4 space-y-3">
          {underutilized.length === 0 && (
            <p className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-500">
              No categories currently cross the underutilization threshold.
            </p>
          )}
          {underutilized.map(({ category, unspent, unspentPct }) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className="block rounded-lg border border-rose-200 bg-rose-50 p-4 hover:border-rose-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-slate-900">{category.name}</span>
                <span className="text-sm font-semibold text-rose-700">
                  {formatPHP(unspent)} unspent ({Math.round(unspentPct * 100)}%)
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {category.area ?? "Citywide"} · Final {formatPHP(category.final_amount)} · Spent{" "}
                {formatPHP(category.actual_spent)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">
          Proposed vs. final vs. spent, by category
        </h2>
        <div className="mt-4 space-y-4 rounded-lg border border-slate-200 bg-white p-5">
          {categories.map((c) => (
            <div key={c.id}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-800">{c.name}</span>
                <span className="text-xs text-slate-500">{c.area ?? "Citywide"}</span>
              </div>
              <div className="mt-1.5 space-y-1">
                <Bar label="Proposed" amount={c.proposed_amount} max={maxProposed} color="bg-slate-300" />
                <Bar label="Final" amount={c.final_amount} max={maxProposed} color="bg-amber-600" />
                <Bar label="Spent" amount={c.actual_spent} max={maxProposed} color="bg-emerald-600" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Bar({
  label,
  amount,
  max,
  color,
}: {
  label: string;
  amount: number | null;
  max: number;
  color: string;
}) {
  const widthPct = amount === null ? 0 : Math.max((amount / max) * 100, amount > 0 ? 1 : 0);
  return (
    <div className="flex items-center gap-3">
      <span className="w-14 shrink-0 text-xs text-slate-500">{label}</span>
      <div className="h-2.5 flex-1 rounded-full bg-slate-100">
        <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${widthPct}%` }} />
      </div>
      <span className="w-28 shrink-0 text-right text-xs text-slate-600">{formatPHP(amount)}</span>
    </div>
  );
}
