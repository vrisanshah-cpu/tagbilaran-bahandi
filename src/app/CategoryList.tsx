"use client";

import { useMemo, useState } from "react";
import { BudgetCategory, SECTORS } from "@/lib/types";
import { CategoryCard } from "@/components/CategoryCard";

export function CategoryList({ categories }: { categories: BudgetCategory[] }) {
  const [sector, setSector] = useState<string>("All");

  const filtered = useMemo(
    () => (sector === "All" ? categories : categories.filter((c) => c.sector === sector)),
    [categories, sector]
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSector("All")}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            sector === "All"
              ? "bg-amber-700 text-white"
              : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
          }`}
        >
          All sectors
        </button>
        {SECTORS.map((s) => (
          <button
            key={s}
            onClick={() => setSector(s)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              sector === s
                ? "bg-amber-700 text-white"
                : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-8 text-center text-sm text-slate-500">
          No budget line items in this sector yet.
        </p>
      )}
    </div>
  );
}
