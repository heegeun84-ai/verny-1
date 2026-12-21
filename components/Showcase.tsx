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
  ["LENGTH", "27cm"],
  ["BAND", "6cm wide"],
  ["SIZE", "FREE 250–280"],
  ["ORIGIN", "Made in Korea"],
  ["SET", "3 pairs · 4 colors"],
];

// THE COLLECTION — "스토리 퍼스트" 리뉴얼(2026-12-21): 4컬러 확대 모달(DetailZoom)은 그대로 유지하고,
// 섹션 제목과 스펙 스트립만 새 스토리(27cm · 6cm 밴드 · MADE IN KOREA)에 맞춰 정리했다.
export default function Showcase() {
  const [color, setColor] = useState<Sock>("navy");
  const active = COLORS.find((c) => c.key === color)!;

  return (
    <section id="product" className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--line)" }}>
      <Reveal>
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto clamp(32px,4vw,56px)" }}>
          <span className="eyebrow">The Collection</span>
          <h2 className="serif" style={{ fontSize: "clamp(26px,3.6vw,44px)", fontWeight: 500, color: "var(--navy)", margin: "10px 0 12px" }}>
            Four Colors
          </h2>
          <p style={{ fontSize: 14.5, lineHeight: 1.8, color: "var(--ink-soft)", margin: 0, wordBreak: "keep-all" }}>
            블랙 · 다크네이비 · 차콜 · 브라운. 네 컬러 모두 27cm 장목, 6cm 와이드 밴드, MADE IN KOREA.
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
            <span className="eyebrow">The Socks</span>
            <div className="serif" style={{ fontSize: "clamp(30px,4.4vw,52px)", fontWeight: 500, color: "var(--navy)", margin: "10px 0 26px" }}>
              {active.label}
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 34 }}>
              {COLORS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setColor(c.key)}
                  aria-label={c.label}
                  style={{ width: 76, display: "flex", flexDirection: "column", alignItems: "center", gap: 9, background: "none", border: "none", cursor: "pointer" }}
                >
                  <span
                    style={{
                      width: 30, height: 30, borderRadius: "50%", background: c.dot,
                      outline: color === c.key ? "1px solid var(--gold)" : "1px solid var(--line)",
                      outlineOffset: 3, transition: "outline-color .2s",
                    }}
                  />
                  <span style={{ fontSize: 10.5, letterSpacing: "0.08em", whiteSpace: "nowrap", color: color === c.key ? "var(--navy)" : "var(--ink-soft)" }}>{c.label}</span>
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

            <p style={{ fontSize: 12, letterSpacing: "0.04em", color: "var(--ink-soft)", margin: "18px 0 0" }}>
              사진을 클릭하면 <b style={{ color: "var(--gold)", fontWeight: 600 }}>9×2 RIB · WIDE BAND DETAIL</b> 확대 컷을 보실 수 있습니다.
            </p>
          </div>
        </Reveal>
      </div>

      <style>{`
        @keyframes fade { from { opacity: .3 } to { opacity: 1 } }
        .sc-specs { display: flex; flex-wrap: wrap; gap: 14px 18px; font-size: 12px; color: var(--ink-soft); letter-spacing: 0.04em; line-height: 1.6; }
        .sc-specs > div > div { font-size: 10.5px; letter-spacing: 0.16em; margin-bottom: 2px; font-weight: 500; }
      `}</style>
    </section>
  );
}
