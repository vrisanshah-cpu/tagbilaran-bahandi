"use server";

import { redirect } from "next/navigation";
import { checkStaffPassword, createStaffSession } from "@/lib/staff-auth";

export interface LoginState {
  error?: string;
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const name = String(formData.get("name") || "").trim();
  const password = String(formData.get("password") || "");

  if (!name) {
    return { error: "Please enter your name." };
  }
  if (!checkStaffPassword(password)) {
    return { error: "Incorrect demo password." };
  }

  await createStaffSession(name);
  redirect("/staff");
}
