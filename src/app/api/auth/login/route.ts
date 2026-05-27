import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { setSessionCookies } from "@/lib/auth-cookies";
import { isSupabaseConfigured } from "@/lib/auth-mode";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      const response = NextResponse.json({
        data: {
          user: {
            id: "demo-user",
            email: parsed.data.email
          },
          redirectTo: "/dashboard",
          demoMode: true
        }
      });

      response.cookies.set("msr_session", "demo", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
      });

      return response;
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password
    });

    if (error || !data.session) {
      return NextResponse.json({ error: error?.message ?? "Unable to sign in" }, { status: 401 });
    }

    const response = NextResponse.json({
      data: {
        user: data.user,
        redirectTo: "/dashboard"
      }
    });

    setSessionCookies(response, data.session);
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Sign-in failed."
      },
      { status: 500 }
    );
  }
}