import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { setSessionCookies } from "@/lib/auth-cookies";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const redirect = url.searchParams.get("redirect") ?? "/dashboard";
  const safeRedirect = redirect.startsWith("/") ? redirect : "/dashboard";
  const target = new URL(safeRedirect, url.origin);

  if (!code) {
    target.pathname = "/auth/login";
    target.searchParams.set("error", "Missing auth code");
    return NextResponse.redirect(target);
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.session) {
    target.pathname = "/auth/login";
    target.searchParams.set("error", error?.message ?? "OAuth callback failed");
    return NextResponse.redirect(target);
  }

  const response = NextResponse.redirect(target);
  setSessionCookies(response, data.session);
  return response;
}