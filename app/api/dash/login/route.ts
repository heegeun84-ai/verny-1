import { NextRequest, NextResponse } from "next/server";
import { DASH_COOKIE, checkPassword, signToken, isRateLimited, recordFailure, clearAttempts } from "@/lib/dash/auth";

// 프록시/CDN을 거치므로 x-forwarded-for의 첫 IP를 사용 (Vercel이 신뢰 가능하게 설정)
function clientKey(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const key = clientKey(req);
  if (isRateLimited(key)) {
    return NextResponse.json({ ok: false, error: "too_many_attempts" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  if (!body || !checkPassword(String(body.password ?? ""))) {
    recordFailure(key);
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  clearAttempts(key);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(DASH_COOKIE, signToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return res;
}
