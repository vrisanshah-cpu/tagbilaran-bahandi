import Link from "next/link";
import { BudgetCategory } from "@/lib/types";
import { formatPHP } from "@/lib/format";

export function CategoryCard({ category }: { category: BudgetCategory }) {
  const decided = category.final_amount !== null;
  return (
    <Link
      href={`/category/${category.id}`}
      className="block rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-amber-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            {category.sector}
          </span>
          <h3 className="mt-2 text-base font-semibold text-slate-900">{category.name}</h3>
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
      <p className="mt-3 line-clamp-2 text-sm text-slate-600">{category.description}</p>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-slate-500">Proposed: </span>
          <span className="font-semibold text-slate-900">{formatPHP(category.proposed_amount)}</span>
        </div>
        <div>
          <span className="text-slate-500">Final: </span>
          <span className="font-semibold text-slate-900">{formatPHP(category.final_amount)}</span>
        </div>
      </div>
    </Link>
  );
}
