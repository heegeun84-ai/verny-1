"use client";

import Image from "next/image";
import { useState } from "react";

export type Scene = { key: string; label: string; before: string; after: string; caption: string };

// 전후 비교 — 장면이 2개 이상일 때만 상단에 장면 선택(텍스트 탭)을 보여준다
export default function BeforeAfter({ scenes }: { scenes: Scene[] }) {
  const [cur, setCur] = useState(0);
  const s = scenes[cur];
  const items = [
    { src: s.before, tag: "Before", label: "23~25cm 일반 양말 · 흘러내려 드러난 정강이", alt: `${s.caption} — 짧은 양말이 흘러내려 바지 밑단 아래로 맨살이 드러난 모습` },
    { src: s.after, tag: "After", label: "VERNY 장목 드레스 삭스 · 맨살 노출 없음", alt: `${s.caption} — 같은 자세에서 VERNY 장목 양말이 종아리까지 덮어 맨살이 보이지 않는 모습` },
  ];

  return (
    <div style={{ marginBottom: 8 }}>
      {scenes.length > 1 && (
        <div role="tablist" aria-label="장면 선택" style={{ display: "flex", justifyContent: "center", gap: "clamp(18px,3vw,36px)", marginBottom: 22 }}>
          {scenes.map((x, i) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={i === cur}
              onClick={() => setCur(i)}
              style={{
                padding: "6px 2px", background: "none", border: "none", cursor: "pointer",
                borderBottom: `1px solid ${i === cur ? "var(--navy)" : "transparent"}`,
                color: i === cur ? "var(--navy)" : "var(--ink-soft)", fontSize: 13.5, letterSpacing: "0.08em",
              }}
            >
              {x.label}
            </button>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(8px,1.6vw,20px)" }}>
        {items.map((x) => (
          <figure key={x.tag} style={{ margin: 0 }}>
            <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", background: "var(--paper-2)" }}>
              <Image key={x.src} src={x.src} alt={x.alt} fill sizes="(max-width: 900px) 48vw, 540px" style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ paddingTop: 14, display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="serif" style={{ fontSize: "clamp(18px,2vw,24px)", fontStyle: "italic", color: x.tag === "After" ? "var(--navy)" : "var(--ink-soft)" }}>{x.tag}</span>
              <span style={{ fontSize: "clamp(11.5px,1.3vw,13px)", letterSpacing: "0.02em", color: "var(--ink-soft)" }}>{x.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
