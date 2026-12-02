import { describe, it, expect } from "vitest";
import { signToken, verifyToken, checkPassword, isRateLimited, recordFailure, clearAttempts } from "./auth";

describe("auth token", () => {
  it("서명한 토큰은 검증을 통과한다", () => {
    expect(verifyToken(signToken())).toBe(true);
  });
  it("만료된 토큰은 거부", () => {
    const past = Date.now() - 8 * 24 * 60 * 60 * 1000;
    expect(verifyToken(signToken(past))).toBe(false);
  });
  it("변조된 토큰은 거부", () => {
    const t = signToken();
    const [exp] = t.split(".");
    expect(verifyToken(`${exp}.${"0".repeat(64)}`)).toBe(false);
  });
  it("만료시각만 바꿔치기해도 거부", () => {
    const t = signToken();
    const mac = t.split(".")[1];
    expect(verifyToken(`${Date.now() + 999999999}.${mac}`)).toBe(false);
  });
  it("undefined/빈 문자열은 거부", () => {
    expect(verifyToken(undefined)).toBe(false);
    expect(verifyToken("")).toBe(false);
  });
});

describe("checkPassword", () => {
  it("기본 비밀번호 1234", () => {
    expect(checkPassword("1234")).toBe(true);
    expect(checkPassword("0000")).toBe(false);
  });
});

describe("로그인 시도 제한", () => {
  it("실패 5회까지는 허용, 6회째부터 제한", () => {
    const key = "test-ip-1";
    const now = Date.now();
    for (let i = 0; i < 5; i++) {
      expect(isRateLimited(key, now)).toBe(false);
      recordFailure(key, now);
    }
    expect(isRateLimited(key, now)).toBe(true);
  });

  it("창(15분)이 지나면 다시 허용", () => {
    const key = "test-ip-2";
    const now = Date.now();
    for (let i = 0; i < 5; i++) recordFailure(key, now);
    expect(isRateLimited(key, now)).toBe(true);
    const later = now + 16 * 60 * 1000;
    expect(isRateLimited(key, later)).toBe(false);
  });

  it("성공 시 clearAttempts로 카운트 초기화", () => {
    const key = "test-ip-3";
    const now = Date.now();
    for (let i = 0; i < 4; i++) recordFailure(key, now);
    expect(isRateLimited(key, now)).toBe(false);
    clearAttempts(key);
    recordFailure(key, now);
    expect(isRateLimited(key, now)).toBe(false);
  });

  it("서로 다른 key는 독립적으로 카운트", () => {
    const now = Date.now();
    for (let i = 0; i < 5; i++) recordFailure("ip-a", now);
    expect(isRateLimited("ip-a", now)).toBe(true);
    expect(isRateLimited("ip-b", now)).toBe(false);
  });
});
