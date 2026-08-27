import Link from "next/link";
import { listCategories } from "@/lib/store";
import { CategoryList } from "./CategoryList";

// Render at request time, not build time: this app shares a remote
// Supabase project, so build-time data must never gate a deploy.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const categories = await listCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Have your say on Tagbilaran City&apos;s budget
        </h1>
        <p className="mt-3 text-slate-600">
          Below is the City&apos;s proposed FY2026 budget by category and area. Browse a
          category to see the details, share your priority ranking or comment tied to your
          barangay, and later check the{" "}
          <Link href="/dashboard" className="font-medium text-amber-700 underline">
            impact dashboard
          </Link>{" "}
          to see how (or whether) resident input shaped the final decision — and where
          allocated funds went unspent.
        </p>
        <p className="mt-3 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
          This tool does not disburse funds or make allocation decisions automatically.
          Every final amount and decision note below is entered by City Budget Office staff.
        </p>
      </div>
      <div className="mt-8">
        <CategoryList categories={categories} />
      </div>
    </div>
  );
}
