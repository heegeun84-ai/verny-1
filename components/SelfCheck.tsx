"use client";

import { useState } from "react";
import { INSTAGRAM_DM_URL, EXT } from "@/data/social";

// "나도 그런가?" 셀프 체크 — 체크 수에 따라 메시지, 인스타그램 DM 문의·단체 문의로 연결 (스마트스토어는 폐쇄몰 운영 — 링크 금지)
const ITEMS = [
  "앉아서 다리를 꼬면 바지 밑단 아래로 맨살이 보인다",
  "오후가 되면 양말이 흘러내려 발목에 주름이 잡힌다",
  "미팅·상담처럼 마주 앉는 자리가 하루에 한 번 이상 있다",
  "조문·격식 자리에 신을 검정 장목 양말이 따로 없다",
];

export default function SelfCheck() {
  const [on, setOn] = useState<boolean[]>(ITEMS.map(() => false));
  const n = on.filter(Boolean).length;
  const msg =
    n === 0
      ? "해당되는 항목을 눌러 보세요."
      : n === 1
        ? "한 번쯤은 보였을 수 있습니다. 상대는 생각보다 발목을 자주 봅니다."
        : "지금 신고 있는 양말이 인상을 깎고 있을 가능성이 큽니다. 장목 드레스 삭스로 바꿀 때입니다.";

  return (
    <div style={{ border: "1px solid var(--line)", background: "var(--paper)", padding: "clamp(22px,3vw,34px)" }}>
      <span className="eyebrow">셀프 체크</span>
      <h3 className="serif" style={{ fontSize: "clamp(22px,2.4vw,28px)", fontWeight: 500, color: "var(--navy)", margin: "8px 0 20px" }}>
        나도 해당될까?
      </h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
        {ITEMS.map((t, i) => (
          <li key={t}>
            <button
              type="button"
              aria-pressed={on[i]}
              onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
              style={{
                width: "100%", textAlign: "left", display: "flex", gap: 12, alignItems: "flex-start",
                padding: "14px 16px", cursor: "pointer", fontSize: "clamp(16px, 1.05vw, 17px)", lineHeight: 1.6, color: "var(--ink)",
                background: on[i] ? "rgba(176,140,80,0.10)" : "transparent",
                border: `1px solid ${on[i] ? "var(--gold)" : "var(--line)"}`, borderRadius: 2, transition: "all .2s",
              }}
            >
              <span aria-hidden style={{ flex: "0 0 20px", height: 20, marginTop: 2, border: `1px solid ${on[i] ? "var(--gold)" : "var(--ink-soft)"}`, background: on[i] ? "var(--gold)" : "transparent", color: "#fff", fontSize: 13, lineHeight: "18px", textAlign: "center" }}>
                {on[i] ? "✓" : ""}
              </span>
              {t}
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" style={{ margin: "20px 0 22px", fontSize: "clamp(16px, 1.05vw, 17px)", lineHeight: 1.7, color: n >= 2 ? "var(--navy)" : "var(--ink-soft)", fontWeight: n >= 2 ? 600 : 400 }}>
        {n > 0 && <b style={{ color: "var(--gold)", marginRight: 8 }}>{n}/{ITEMS.length}</b>}
        {msg}
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a href={INSTAGRAM_DM_URL} {...EXT} className="btn btn-gold">Instagram DM 문의</a>
        <a href="#partnership" className="btn btn-ghost">단체 · 답례품 문의</a>
      </div>
    </div>
  );
}
