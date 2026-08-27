import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("YOUR_PROJECT")
);

/**
 * This project shares one Supabase instance with every other city
 * civic-tech demo in this workspace — every table name here is prefixed
 * `tagbilaran_` so it can't collide with another venture's tables in the
 * same Postgres database. See supabase/migrations/0001_init.sql.
 *
 * Anon-key client for public reads and the public "submit priority input"
 * insert (both allowed by RLS — see the migration). Only meaningfully
 * usable once env vars are set; src/lib/store.ts falls back to a local
 * JSON file otherwise. Staff writes (allocation edits) go through
 * src/lib/supabase-admin.ts instead, never this client.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
