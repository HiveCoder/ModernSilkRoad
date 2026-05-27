import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const redirectPath = url.searchParams.get("redirect") ?? "/dashboard";
  const origin = url.origin;
  const callbackUrl = `${origin}/auth/callback?redirect=${encodeURIComponent(redirectPath)}`;

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl
    }
  });

  if (error || !data.url) {
    return NextResponse.json({ error: error?.message ?? "Unable to initialize Google OAuth" }, { status: 400 });
  }

  return NextResponse.redirect(data.url);
}