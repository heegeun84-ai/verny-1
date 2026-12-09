"use client";

import Image from "next/image";
import { DETAIL } from "@/data/lookbook";
import Reveal from "./Reveal";

// Details — 4컬러 × 2구도. 컬러명은 세리프, 사진은 여백과 얇은 선으로만 정리해 에디토리얼 톤 유지.
export default function Detail() {
  return (
    <section id="detail" className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--line)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: "clamp(40px,5vw,64px)" }}>
          <span className="eyebrow">Four Colors · 9×2 Rib</span>
          <h2 className="serif" style={{ fontSize: "clamp(26px,3.6vw,44px)", fontWeight: 500, color: "var(--navy)", margin: "10px 0 0", letterSpacing: "0.02em" }}>
            Details
          </h2>
        </div>
      </Reveal>

      <div className="dt-grid">
        {DETAIL.map((c, i) => (
          <Reveal key={c.color} delay={i * 0.08}>
            <div className="dt-col">
              <div className="dt-head">
                <span aria-hidden className="dt-dot" style={{ background: c.hex }} />
                <span className="serif dt-name">{c.name}</span>
                <span className="dt-ko">{c.ko}</span>
              </div>
              {c.shots.map((s, j) => (
                <figure key={s.src} className="dt-fig">
                  <div className="dt-img">
                    <Image src={s.src} alt={s.alt} fill sizes="(max-width: 900px) 46vw, 270px" style={{ objectFit: "cover" }} />
                  </div>
                  <figcaption className="dt-cap">{j === 0 ? "Close" : "Styled"}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <style>{`
        .dt-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(14px, 2vw, 28px); max-width: 1160px; margin: 0 auto; }
        .dt-col { display: flex; flex-direction: column; gap: 14px; }
        .dt-head { display: flex; align-items: baseline; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
        .dt-dot { width: 10px; height: 10px; border-radius: 50%; flex: none; transform: translateY(-1px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
        .dt-name { font-size: clamp(17px, 1.6vw, 21px); color: var(--navy); }
        .dt-ko { margin-left: auto; font-size: 11px; letter-spacing: 0.12em; color: var(--ink-soft); }
        .dt-fig { margin: 0; }
        .dt-img { position: relative; aspect-ratio: 4 / 5; overflow: hidden; background: var(--paper-2); }
        .dt-img img { transition: transform 1.1s cubic-bezier(.22,1,.36,1); }
        .dt-fig:hover .dt-img img { transform: scale(1.04); }
        .dt-cap { padding-top: 8px; font-size: 10.5px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--ink-soft); }
        @media (max-width: 900px) { .dt-grid { grid-template-columns: repeat(2, 1fr); row-gap: 40px; } }
      `}</style>
    </section>
  );
}
