// 대시보드 인증 — HMAC 서명 토큰을 httpOnly 쿠키에 담는다. DB 세션 없음.
import { createHmac, timingSafeEqual } from "crypto";

export const DASH_COOKIE = "vny_dash";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.DASH_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") throw new Error("DASH_SECRET 미설정 — 프로덕션에서 기본 시크릿 사용 불가");
  return "verny-dash-dev-secret";
}

function mac(exp: number): string {
  return createHmac("sha256", secret()).update(`dash.${exp}`).digest("hex");
}

export function signToken(now: number = Date.now()): string {
  const exp = now + WEEK_MS;
  return `${exp}.${mac(exp)}`;
}

export function verifyToken(token: string | undefined, now: number = Date.now()): boolean {
  if (!token) return false;
  const [expStr, sig] = token.split(".");
  const exp = Number(expStr);
  if (!exp || !sig || exp < now) return false;
  const expect = mac(exp);
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expect));
  } catch {
    return false;
  }
}

export function checkPassword(pw: string): boolean {
  return pw === (process.env.DASH_PASSWORD || "1234");
}

// 로그인 시도 제한 — 무차별 대입(brute force) 방어.
// 인스턴스 메모리 기반이라 서버리스 콜드스타트 시 초기화될 수 있지만,
// 같은 워커가 재사용되는 동안은 유효해 자동화된 대입 공격의 속도를 크게 늦춘다.
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15분
const RATE_LIMIT_MAX = 5; // 창(window) 내 허용 실패 횟수

type Attempt = { count: number; firstAt: number };
const attempts = new Map<string, Attempt>();

function sweep(now: number) {
  for (const [key, a] of attempts) {
    if (now - a.firstAt > RATE_LIMIT_WINDOW_MS) attempts.delete(key);
  }
}

export function isRateLimited(key: string, now: number = Date.now()): boolean {
  sweep(now);
  const a = attempts.get(key);
  if (!a || now - a.firstAt > RATE_LIMIT_WINDOW_MS) return false;
  return a.count >= RATE_LIMIT_MAX;
}

export function recordFailure(key: string, now: number = Date.now()): void {
  sweep(now);
  const a = attempts.get(key);
  if (!a || now - a.firstAt > RATE_LIMIT_WINDOW_MS) {
    attempts.set(key, { count: 1, firstAt: now });
  } else {
    a.count += 1;
  }
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
