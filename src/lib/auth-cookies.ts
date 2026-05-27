import { NextResponse } from "next/server";
import { Session } from "@supabase/supabase-js";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

export function setSessionCookies(response: NextResponse, session: Session) {
  response.cookies.set("msr_session", "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE
  });

  response.cookies.set("sb-access-token", session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: session.expires_in ?? COOKIE_MAX_AGE
  });

  response.cookies.set("sb-refresh-token", session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE
  });
}

export function clearSessionCookies(response: NextResponse) {
  response.cookies.set("msr_session", "", { path: "/", maxAge: 0 });
  response.cookies.set("sb-access-token", "", { path: "/", maxAge: 0 });
  response.cookies.set("sb-refresh-token", "", { path: "/", maxAge: 0 });
}