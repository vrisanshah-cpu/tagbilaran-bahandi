import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Placeholder-only staff auth for this concept demo. NOT production auth —
 * a real deployment must replace this with Supabase Auth (email/password or
 * SSO scoped to City Budget Office staff accounts) before any real
 * allocation data is edited here.
 */
const STAFF_DEMO_PASSWORD = process.env.STAFF_DEMO_PASSWORD || "bahandi2026";
const COOKIE_NAME = "tb_staff_session";
const NAME_COOKIE = "tb_staff_name";

export function checkStaffPassword(password: string): boolean {
  return password === STAFF_DEMO_PASSWORD;
}

export async function createStaffSession(staffName: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, "granted", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  store.set(NAME_COOKIE, staffName, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearStaffSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  store.delete(NAME_COOKIE);
}

export async function isStaffAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === "granted";
}

export async function getStaffName(): Promise<string> {
  const store = await cookies();
  return store.get(NAME_COOKIE)?.value || "City Budget Office (demo)";
}

/**
 * The Next.js proxy matcher only covers page navigations, not Server
 * Function invocations — so every staff-only server action must call this
 * itself rather than relying on src/proxy.ts alone.
 */
export async function requireStaffSession(): Promise<void> {
  const authenticated = await isStaffAuthenticated();
  if (!authenticated) {
    redirect("/staff/login");
  }
}

export { COOKIE_NAME as STAFF_COOKIE_NAME };
