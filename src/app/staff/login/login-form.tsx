"use client";

import { useActionState } from "react";
import { login, LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{state.error}</div>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="e.g. Budget Officer name"
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
          Demo password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-amber-600 focus:outline-none"
        />
        <p className="mt-1 text-xs text-slate-400">
          Placeholder auth for this demo — default is <code>bahandi2026</code> unless changed
          via the STAFF_DEMO_PASSWORD env var.
        </p>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
