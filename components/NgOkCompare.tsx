"use client";

import Image from "next/image";
import { useRef, useState } from "react";

// 같은 사람 · 같은 자세 — NG(짧은 길이·흘러내림) ↔ OK(VERNY 장목) 드래그 비교
const ROLES = [
  { key: "dealer", label: "수입차 딜러" },
  { key: "sales", label: "보험 · 영업" },
  { key: "executive", label: "임원 · PB" },
  { key: "lawyer", label: "변호사" },
  { key: "tax", label: "회계 · 세무" },
  { key: "doctor", label: "의사" },
];

export default function NgOkCompare() {
  const [role, setRole] = useState(ROLES[0].key);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const label = ROLES.find((r) => r.key === role)!.label;

  return (
    <div>
      <div role="tablist" aria-label="직군 선택" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 18 }}>
        {ROLES.map((r) => {
          const on = r.key === role;
          return (
            <button
              key={r.key}
              role="tab"
              aria-selected={on}
              onClick={() => { setRole(r.key); setPos(50); }}
              style={{
                padding: "8px 14px", fontSize: 13, borderRadius: 999, cursor: "pointer",
                border: `1px solid ${on ? "var(--navy)" : "var(--line)"}`,
                background: on ? "var(--navy)" : "transparent", color: on ? "#fff" : "var(--ink-soft)",
              }}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <div
        ref={box}
        onPointerDown={(e) => { dragging.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => dragging.current && move(e.clientX)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
        style={{ position: "relative", aspectRatio: "1122 / 694", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)", touchAction: "pan-y", cursor: "ew-resize", userSelect: "none" }}
      >
        <Image src={`/lib/ng/${role}-ok.webp`} alt={`${label} — VERNY 장목 양말로 다리를 꼬아도 맨살이 보이지 않는 모습`} fill sizes="(max-width: 1120px) 100vw, 1120px" style={{ objectFit: "cover" }} draggable={false} />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={`/lib/ng/${role}-ng.webp`} alt={`${label} — 짧거나 흘러내린 양말로 발목 맨살이 드러난 모습`} fill sizes="(max-width: 1120px) 100vw, 1120px" style={{ objectFit: "cover" }} draggable={false} />
        </div>
        <span style={{ ...tag, left: 10, background: "rgba(150,30,30,0.9)", opacity: pos > 12 ? 1 : 0 }}>NG · 짧은 길이 · 흘러내림</span>
        <span style={{ ...tag, right: 10, background: "rgba(20,32,60,0.88)", opacity: pos < 88 ? 1 : 0 }}>OK · VERNY 장목</span>
        <div aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 2, marginLeft: -1, background: "#fff", boxShadow: "0 0 8px rgba(0,0,0,.4)" }}>
          <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 40, height: 40, borderRadius: "50%", background: "#fff", color: "var(--navy)", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 700, boxShadow: "0 4px 14px rgba(0,0,0,.3)" }}>‹ ›</span>
        </div>
      </div>
      <input
        type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="NG와 OK 비교 위치" style={{ width: "100%", marginTop: 12, accentColor: "var(--navy)" }}
      />
      <p style={{ margin: "4px 0 0", textAlign: "center", fontSize: 12, color: "var(--ink-soft)" }}>
        좌우로 밀어 비교해 보세요 · 연출 이미지
      </p>
    </div>
  );
}

const tag: React.CSSProperties = {
  position: "absolute", bottom: 10, padding: "5px 10px", fontSize: "clamp(10.5px,1.4vw,12px)", fontWeight: 600,
  letterSpacing: "0.04em", color: "#fff", borderRadius: 2, transition: "opacity .2s", pointerEvents: "none",
};
