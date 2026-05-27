import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { setSessionCookies } from "@/lib/auth-cookies";
import { isSupabaseConfigured } from "@/lib/auth-mode";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      const response = NextResponse.json({
        data: {
          user: {
            id: `demo-${Date.now()}`,
            email: parsed.data.email,
            user_metadata: {
              full_name: parsed.data.name
            }
          },
          needsEmailVerification: false,
          redirectTo: "/onboarding",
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
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.name
        }
      }
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const response = NextResponse.json({
      data: {
        user: data.user,
        needsEmailVerification: !data.session,
        redirectTo: data.session ? "/onboarding" : "/auth/login"
      }
    });

    if (data.session) {
      setSessionCookies(response, data.session);
    }

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Signup failed."
      },
      { status: 500 }
    );
  }
}