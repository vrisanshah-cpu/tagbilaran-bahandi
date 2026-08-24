import { NextRequest, NextResponse } from "next/server";
import { STAFF_COOKIE_NAME } from "./lib/staff-auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/staff") && pathname !== "/staff/login") {
    const session = request.cookies.get(STAFF_COOKIE_NAME)?.value;
    if (session !== "granted") {
      const loginUrl = new URL("/staff/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/staff/:path*"],
};
