import { NextResponse } from "next/server";
import { clearSessionCookies } from "@/lib/auth-cookies";

export async function POST() {
  const response = NextResponse.json({ data: { success: true } });
  clearSessionCookies(response);
  return response;
}