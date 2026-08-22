import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// DEMO credentials only — there is no backend/database in this project yet.
// Replace this check with a real lookup (hashed password, database, etc.)
// when connecting a real backend. See README.md.
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "sedati123";
const SESSION_COOKIE = "admin_session";
const SESSION_VALUE = "demo-authenticated";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const username = body?.username?.trim();
  const password = body?.password;

  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, SESSION_VALUE, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 60, // 36 hours
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { ok: false, error: "Username atau password salah." },
    { status: 401 }
  );
}