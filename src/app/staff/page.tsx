import Link from "next/link";
import { requireStaffSession, getStaffName } from "@/lib/staff-auth";
import { listCategories } from "@/lib/store";
import { formatPHP } from "@/lib/format";
import { logout } from "./actions";

export default async function StaffPage() {
  await requireStaffSession();
  const [staffName, categories] = await Promise.all([getStaffName(), listCategories()]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">City Budget Office panel</h1>
          <p className="mt-1 text-sm text-slate-500">Signed in as {staffName}</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Sign out
          </button>
        </form>
      </div>

      <p className="mt-4 max-w-2xl text-sm text-slate-600">
        Record the final allocation and actual spend for each budget line item, and note how
        (or whether) citizen input factored into the decision. This is staff-entered only — no
        allocation is calculated or disbursed automatically.
      </p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Area</th>
              <th className="px-4 py-3">Proposed</th>
              <th className="px-4 py-3">Final</th>
              <th className="px-4 py-3">Spent</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium text-slate-800">{c.name}</td>
                <td className="px-4 py-3 text-slate-500">{c.area ?? "Citywide"}</td>
                <td className="px-4 py-3 text-slate-700">{formatPHP(c.proposed_amount)}</td>
                <td className="px-4 py-3 text-slate-700">{formatPHP(c.final_amount)}</td>
                <td className="px-4 py-3 text-slate-700">{formatPHP(c.actual_spent)}</td>
                <td className="px-4 py-3">
                  {c.final_amount === null ? (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      Pending
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      Decided
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/staff/category/${c.id}`}
                    className="font-medium text-amber-700 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
