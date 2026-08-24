"use server";

import { redirect } from "next/navigation";
import { clearStaffSession } from "@/lib/staff-auth";

export async function logout() {
  await clearStaffSession();
  redirect("/staff/login");
}
