"use client";

import Reveal from "./Reveal";
import GiftSetCarousel from "./GiftSetCarousel";

// THE GIFT SET — "스토리 퍼스트" 리뉴얼(2026-12-21): 2종 캐러셀(GiftSetCarousel)은 그대로 유지하고,
// 선물의 이유를 창업자 스토리와 이어 준다.
const SPECS = ["27cm 장목 · 6cm 와이드 밴드", "면 80 · 폴리에스터 14 · 라이크라 3 · 나일론 3", "FREE 250–280 mm", "3족 구성 · 기프트 박스 · MADE IN KOREA"];

export default function Story() {
  return (
    <section
      id="story"
      className="section"
      style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)" }}
    >
      <div className="grid-2" style={{ gap: "clamp(40px,6vw,110px)", alignItems: "center", maxWidth: 1180, margin: "0 auto" }}>
        <Reveal>
          <GiftSetCarousel />
        </Reveal>

        <Reveal delay={0.1}>
          <div style={{ wordBreak: "keep-all" }}>
            <h2
              className="serif"
              style={{ fontStyle: "italic", fontSize: "clamp(28px,3.4vw,42px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.25, margin: "0 0 22px" }}
            >
              Trust Begins<br />at the Detail
            </h2>
            <p style={{ fontSize: "clamp(16px,1.1vw,17.5px)", lineHeight: 1.85, color: "#3a414c", margin: "0 0 28px" }}>
              왜 만들었는지 아는 사람에게 건네는 선물. 쿨 세트(블랙·차콜·네이비)와 웜 세트(블랙·브라운·네이비)
              3족 구성에 기프트 박스와 전용 쇼핑백까지 함께 드립니다.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {SPECS.map((s) => (
                <span key={s} style={{ fontSize: 15, letterSpacing: "0.01em", color: "var(--ink-soft)", lineHeight: 1.55 }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
