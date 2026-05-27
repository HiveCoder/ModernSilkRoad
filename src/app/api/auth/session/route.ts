import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const accessCookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("sb-access-token="));

  const accessToken = accessCookie ? accessCookie.slice("sb-access-token=".length) : undefined;

  if (!accessToken) {
    return NextResponse.json({ data: { authenticated: false } }, { status: 401 });
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser(accessToken);

  if (error || !data.user) {
    return NextResponse.json({ data: { authenticated: false } }, { status: 401 });
  }

  return NextResponse.json({ data: { authenticated: true, user: data.user } });
}