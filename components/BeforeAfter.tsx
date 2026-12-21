"use client";

import Image from "next/image";
import { useState } from "react";

export type Scene = { key: string; label: string; before: string; after: string; caption: string };

// 전후 비교 — "스토리 퍼스트" 리뉴얼(2026-12-21): 사진 아래에 한 줄 결론(✕/✓)을 붙여
// 다리 꼬았을 때 시중 짧은 양말(내려감·맨살 노출) vs VERNY 27cm(종아리까지 커버)를 한눈에 비교한다.
const BULLETS: Record<"before" | "after", string[]> = {
  before: ["앉으면 바지 밑단 아래로 맨살·다리털 노출", "오후가 되면 흘러내려 발목에 주름"],
  after: ["27cm 장목 — 종아리까지 덮어 맨살 노출 없음", "6cm 와이드 밴드 — 흘러내리지 않음"],
};

export default function BeforeAfter({ scenes }: { scenes: Scene[] }) {
  const [cur, setCur] = useState(0);
  const s = scenes[Math.min(cur, scenes.length - 1)];

  const items: {
    key: "before" | "after";
    tag: string;
    name: string;
    src: string;
    caption: string;
    alt: string;
  }[] = [
    {
      key: "before",
      tag: "Before",
      name: "시중 일반 양말 · 23~25cm",
      src: s.before,
      caption: "다리를 꼬자 양말이 흘러내려, 바지 밑단과 양말 사이로 맨살이 드러났습니다.",
      alt: `${s.caption} — 짧은 양말이 흘러내려 바지 밑단 아래로 맨살이 드러난 모습`,
    },
    {
      key: "after",
      tag: "After",
      name: "VERNY · 27cm 장목",
      src: s.after,
      caption: "같은 자세에서도 종아리까지 덮어, 맨살이 전혀 보이지 않습니다.",
      alt: `${s.caption} — 같은 자세에서 VERNY 장목 양말이 종아리까지 덮어 맨살이 보이지 않는 모습`,
    },
  ];

  return (
    <div>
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

      <div className="ba-grid">
        {items.map((x) => (
          <figure key={x.key} className={`ba-card ba-${x.key}`}>
            <div className="ba-head">
              <span className="ba-pill">{x.tag}</span>
              <span className="ba-name">{x.name}</span>
            </div>
            <div className="ba-img">
              <Image key={x.src} src={x.src} alt={x.alt} fill sizes="(max-width: 900px) 48vw, 540px" style={{ objectFit: "cover" }} />
            </div>
            <figcaption className="ba-foot">
              <p className="ba-cap">{x.caption}</p>
              <ul className="ba-list">
                {BULLETS[x.key].map((b) => (
                  <li key={b}>
                    <span className="ba-ic" aria-hidden>{x.key === "before" ? "✕" : "✓"}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        ))}
        <div className="ba-vs" aria-hidden="true">VS</div>
      </div>

      <style>{`
        .ba-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(12px, 2.4vw, 32px); align-items: stretch; }
        .ba-card { margin: 0; display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 2px; overflow: hidden; }
        .ba-after { border-color: rgba(27, 42, 74, 0.55); box-shadow: 0 14px 34px rgba(20, 33, 61, 0.08); }
        .ba-head { display: flex; align-items: center; gap: 10px; padding: 13px 16px; border-bottom: 1px solid var(--line); flex-wrap: wrap; }
        .ba-pill { font-size: 10.5px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; padding: 5px 10px; border-radius: 999px; line-height: 1; }
        .ba-before .ba-pill { background: #fbebe6; color: var(--alert); border: 1px solid #ecc9bf; }
        .ba-after .ba-pill { background: var(--navy); color: #fff; border: 1px solid var(--navy); }
        .ba-name { font-size: clamp(12px, 1.15vw, 14.5px); font-weight: 700; color: var(--navy-deep); letter-spacing: -0.01em; }
        .ba-before .ba-name { color: #5c4a44; }
        .ba-img { position: relative; aspect-ratio: 4 / 5; overflow: hidden; background: var(--paper-2); }
        .ba-foot { padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
        .ba-cap { margin: 0; font-size: clamp(12.5px, 1.15vw, 15px); line-height: 1.65; font-weight: 600; letter-spacing: -0.01em; word-break: keep-all; }
        .ba-before .ba-cap { color: #6e4a40; }
        .ba-after .ba-cap { color: var(--navy-deep); }
        .ba-list { list-style: none; margin: 0; padding: 12px 0 0; border-top: 1px solid var(--line); display: grid; gap: 8px; }
        .ba-list li { display: flex; gap: 8px; align-items: flex-start; font-size: clamp(11.5px, 1.02vw, 13.5px); line-height: 1.55; color: var(--ink-soft); word-break: keep-all; }
        .ba-ic { flex: 0 0 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; font-size: 10px; font-weight: 700; margin-top: 1px; }
        .ba-before .ba-ic { background: #fbebe6; color: var(--alert); }
        .ba-after .ba-ic { background: var(--navy); color: #fff; }
        .ba-vs {
          position: absolute; left: 50%; top: 46%;
          transform: translate(-50%, -50%);
          width: 54px; height: 54px; border-radius: 50%;
          background: var(--navy-deep); color: #fff;
          display: grid; place-items: center;
          font-size: 14px; font-weight: 800; letter-spacing: 0.06em;
          box-shadow: 0 0 0 6px var(--paper);
          pointer-events: none;
        }
        @media (max-width: 640px) {
          .ba-grid { gap: 10px; }
          .ba-head { padding: 10px 10px; gap: 6px; }
          .ba-pill { font-size: 9.5px; padding: 4px 8px; letter-spacing: 0.14em; }
          .ba-foot { padding: 12px 11px 14px; gap: 9px; }
          .ba-list { padding-top: 9px; gap: 6px; }
          .ba-ic { flex: 0 0 15px; height: 15px; font-size: 9px; }
          .ba-vs { width: 38px; height: 38px; font-size: 11px; box-shadow: 0 0 0 4px var(--paper); }
        }
      `}</style>
    </div>
  );
}
