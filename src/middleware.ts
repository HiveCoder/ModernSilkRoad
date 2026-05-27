import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isSupabaseConfigured } from "@/lib/auth-mode";

const protectedRoutes = ["/dashboard", "/trade", "/chat", "/notifications", "/admin"];

export async function middleware(request: NextRequest) {
  const isProtected = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route));

  if (!isSupabaseConfigured()) {
    if (!isProtected) {
      return NextResponse.next();
    }

    const authCookie = request.cookies.get("sb-access-token") ?? request.cookies.get("msr_session");
    if (authCookie) {
      return NextResponse.next();
    }

    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

  const response = NextResponse.next({
    request: {
      headers: request.headers
    }
  });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name) {
        return request.cookies.get(name)?.value;
      },
      set(name, value, options) {
        response.cookies.set({
          name,
          value,
          ...options
        });
      },
      remove(name, options) {
        response.cookies.set({
          name,
          value: "",
          ...options,
          maxAge: 0
        });
      }
    }
  });

  const {
    data: { user }
  } = await supabase.auth.getUser();

  let fallbackUser = null;
  const legacyAccessToken = request.cookies.get("sb-access-token")?.value;

  if (!user && legacyAccessToken) {
    const { data } = await supabase.auth.getUser(legacyAccessToken);
    fallbackUser = data.user;
  }

  if (!isProtected) {
    return response;
  }

  if (!user && !fallbackUser) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/trade/:path*", "/chat/:path*", "/notifications/:path*", "/admin/:path*"]
};