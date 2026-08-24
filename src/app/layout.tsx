import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tagbilaran Bahandi",
  description:
    "See Tagbilaran City's proposed budget, share your priorities, and track how citizen input shaped (or didn't shape) the final allocation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-amber-700 text-sm font-bold text-white">
                TB
              </span>
              <span>Tagbilaran Bahandi</span>
            </Link>
            <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
              <Link href="/" className="hover:text-amber-700">
                Budget Priorities
              </Link>
              <Link href="/dashboard" className="hover:text-amber-700">
                Impact Dashboard
              </Link>
              <Link href="/staff" className="hover:text-amber-700">
                City Staff
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-6xl px-4">
            Demo built for Tagbilaran City&apos;s Open Government Partnership commitment
            PHTAG0001 — Open Budget for an Inclusive and Responsive Budgeting. Budget figures
            are placeholder content pending review by the City Budget Office. Not an official
            City of Tagbilaran website.
          </div>
        </footer>
      </body>
    </html>
  );
}
