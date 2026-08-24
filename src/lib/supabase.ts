import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("YOUR_PROJECT")
);

/**
 * Real Supabase client, only meaningfully usable once env vars are set.
 * Every read/write in this app goes through src/lib/store.ts, which falls
 * back to a local JSON file when isSupabaseConfigured is false — see that
 * file for the swap-over contract. Uses the anon key only: this demo's
 * staff auth is a shared placeholder password (src/lib/staff-auth.ts), not
 * real per-user Supabase Auth, so there is no service-role write path yet.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
