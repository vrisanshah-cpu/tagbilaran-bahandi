import "server-only";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isSupabaseAdminConfigured = Boolean(supabaseUrl && serviceRoleKey);

/**
 * service_role client — bypasses RLS entirely. Only ever imported from
 * src/lib/store.ts's updateAllocation(), which is only ever called from
 * the staff server action after requireStaffSession() has already passed
 * (see src/lib/staff-auth.ts). The `server-only` import makes it a build
 * error to accidentally pull this into any client component. Never expose
 * SUPABASE_SERVICE_ROLE_KEY via a NEXT_PUBLIC_ env var.
 */
export const supabaseAdmin = isSupabaseAdminConfigured
  ? createClient(supabaseUrl as string, serviceRoleKey as string, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;
