"use client";

import { useState } from "react";
import Image from "next/image";
import { type Sock } from "@/data/lookbook";
import Reveal from "./Reveal";
import DetailZoom from "./DetailZoom";

const COLORS: { key: Sock; label: string; dot: string; img: string; detail: string }[] = [
  { key: "navy", label: "Dark Navy", dot: "#22304f", img: "/lib/socks/u-navy.webp", detail: "/lib/socks/u-navy-detail.webp" },
  { key: "charcoal", label: "Charcoal", dot: "#2c2d30", img: "/lib/socks/u-charcoal2.webp", detail: "/lib/socks/u-charcoal-detail.webp" },
  { key: "black", label: "Black", dot: "#1c1c1e", img: "/lib/socks/u-black.webp", detail: "/lib/socks/u-black-detail.webp" },
  { key: "brown", label: "Brown", dot: "#4a302c", img: "/lib/socks/u-brown.webp", detail: "/lib/socks/u-brown-detail.webp" },
];

const SPECS: [string, string][] = [
  ["길이", "27cm"],
  ["밴드", "6cm 와이드"],
  ["사이즈", "FREE 250–280"],
  ["원산지", "MADE IN KOREA"],
  ["구성", "3족 · 4컬러"],
];

// THE COLLECTION — "스토리 퍼스트" 리뉴얼(2026-12-21): 4컬러 확대 모달(DetailZoom)은 그대로 유지하고,
// 섹션 제목과 스펙 스트립만 새 스토리(27cm · 6cm 밴드 · MADE IN KOREA)에 맞춰 정리했다.
export default function Showcase() {
  const [color, setColor] = useState<Sock>("navy");
  const active = COLORS.find((c) => c.key === color)!;

  return (
    <section id="product" className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--line)" }}>
      <Reveal>
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto clamp(32px,4vw,56px)" }}>
          <h2 className="serif" style={{ fontSize: "clamp(28px,3.6vw,44px)", fontWeight: 500, color: "var(--navy)", margin: "0 0 14px" }}>
            Four Colors
          </h2>
          <p style={{ fontSize: "clamp(16px,1.1vw,17.5px)", lineHeight: 1.8, color: "#3a414c", margin: 0, wordBreak: "keep-all" }}>
            블랙 · 다크네이비 · 차콜 · 브라운. 네 컬러 모두 <mark className="hl">27cm</mark> 장목,{" "}
            <mark className="hl">6cm 와이드 밴드</mark>, <mark className="hl">9×2 립</mark> 조직입니다.
          </p>
        </div>
      </Reveal>

      <div className="grid-2" style={{ gap: "clamp(32px,5vw,90px)", alignItems: "center", maxWidth: 1120, margin: "0 auto" }}>
        <Reveal>
          <DetailZoom
            detail={active.detail}
            label={active.label}
            style={{ aspectRatio: "4/5", background: "#ffffff", border: "1px solid var(--line)", borderRadius: 2, overflow: "hidden" }}
          >
            <Image
              key={active.img}
              src={active.img}
              alt={active.label}
              fill
              sizes="(max-width: 900px) 90vw, 45vw"
              style={{ objectFit: "cover", animation: "fade .5s ease" }}
            />
          </DetailZoom>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <div className="serif" style={{ fontSize: "clamp(30px,4.4vw,52px)", fontWeight: 500, color: "var(--navy)", margin: "0 0 26px" }}>
              {active.label}
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 34 }}>
              {COLORS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setColor(c.key)}
                  aria-label={c.label}
                  style={{ width: 86, display: "flex", flexDirection: "column", alignItems: "center", gap: 9, background: "none", border: "none", cursor: "pointer" }}
                >
                  <span
                    style={{
                      width: 34, height: 34, borderRadius: "50%", background: c.dot,
                      outline: color === c.key ? "1px solid var(--gold)" : "1px solid var(--line)",
                      outlineOffset: 3, transition: "outline-color .2s",
                    }}
                  />
                  <span style={{ fontSize: 13.5, letterSpacing: "0.01em", whiteSpace: "nowrap", color: color === c.key ? "var(--navy)" : "var(--ink-soft)", fontWeight: color === c.key ? 700 : 400 }}>{c.label}</span>
                </button>
              ))}
            </div>

            <div className="sc-specs">
              {SPECS.map(([k, v]) => (
                <div key={k}>
                  <div style={{ color: "var(--navy)" }}>{k}</div>
                  {v}
                </div>
              ))}
            </div>

            <p style={{ fontSize: 14.5, letterSpacing: "0.01em", lineHeight: 1.65, color: "var(--ink-soft)", margin: "20px 0 0" }}>
              사진을 클릭하면 <b style={{ color: "var(--navy)", fontWeight: 700 }}>9×2 립 · 와이드 밴드</b> 확대 컷을 보실 수 있습니다.
            </p>
          </div>
        </Reveal>
      </div>

      <style>{`
        @keyframes fade { from { opacity: .3 } to { opacity: 1 } }
        .sc-specs { display: flex; flex-wrap: wrap; gap: 16px 22px; font-size: 15px; color: var(--navy-deep); letter-spacing: 0.01em; line-height: 1.55; font-weight: 500; }
        .sc-specs > div > div { font-size: 13px; letter-spacing: 0.02em; margin-bottom: 3px; font-weight: 600; color: var(--gold); }
      `}</style>
    </section>
  );
}
