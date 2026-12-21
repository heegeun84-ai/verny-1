"use client";

import { useCallback, useRef, useState, type TouchEvent } from "react";
import { motion } from "framer-motion";
import { STUDIO } from "@/data/lookbook";
import ParallaxImage from "./fx/ParallaxImage";

// THE GIFT SET — 쿨 세트 / 웜 세트 2종 슬라이드.
// 좌우 화살표·하단 탭·터치 스와이프로 전환하고, 4:5 비율은 ParallaxImage가 유지한다.
const SETS = [
  { key: "cool", name: "Cool Set", colors: "블랙 · 차콜 · 네이비", ...STUDIO.cool },
  { key: "warm", name: "Warm Set", colors: "블랙 · 브라운 · 네이비", ...STUDIO.warm },
];

const SWIPE_MIN = 42; // px — 이보다 짧은 이동은 스크롤로 본다
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function GiftSetCarousel() {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i + dir + SETS.length) % SETS.length);
  }, []);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // 세로 스크롤과 겹치지 않게 가로 이동이 뚜렷할 때만 넘긴다
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    go(dx < 0 ? 1 : -1);
  };

  const active = SETS[index];

  return (
    <div
      className="gs-wrap"
      role="group"
      aria-roledescription="carousel"
      aria-label="기프트 세트 이미지"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      }}
    >
      <div className="gs-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <motion.div
          className="gs-track"
          initial={false}
          animate={{ x: `${-index * 100}%` }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {SETS.map((s, i) => (
            <div
              key={s.key}
              className="gs-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${SETS.length} — ${s.name}`}
              aria-hidden={i !== index}
            >
              <ParallaxImage src={s.src} alt={s.alt} sizes="(max-width: 900px) 90vw, 48vw" />
            </div>
          ))}
        </motion.div>

        <button type="button" className="gs-btn gs-prev" aria-label="이전 기프트 세트 보기" onClick={() => go(-1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18 9 12l6-6" />
          </svg>
        </button>
        <button type="button" className="gs-btn gs-next" aria-label="다음 기프트 세트 보기" onClick={() => go(1)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="gs-meta">
        <div className="gs-tabs">
          {SETS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className="gs-tab"
              data-active={i === index}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <span className="gs-colors" aria-live="polite">
          {active.colors}
        </span>
      </div>

      <style>{`
        .gs-wrap { position: relative; }
        .gs-wrap:focus-visible { outline: none; }
        .gs-viewport {
          position: relative; aspect-ratio: 4 / 5; overflow: hidden;
          border-radius: 2px; background: var(--paper-2);
          touch-action: pan-y; overscroll-behavior-x: contain;
        }
        .gs-track { display: flex; height: 100%; }
        .gs-slide { position: relative; flex: 0 0 100%; height: 100%; }

        .gs-btn {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 42px; height: 42px; padding: 0; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
          border: 1px solid rgba(27, 42, 74, 0.16);
          background: rgba(255, 255, 255, 0.78);
          -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
          color: var(--navy); opacity: 0.88;
          transition: background .35s, color .35s, border-color .35s, opacity .35s;
        }
        .gs-btn:hover { background: var(--navy); border-color: var(--navy); color: #fff; opacity: 1; }
        .gs-btn:focus-visible { outline: 1px solid var(--gold); outline-offset: 2px; }
        .gs-prev { left: 14px; }
        .gs-next { right: 14px; }

        .gs-meta {
          display: flex; align-items: baseline; justify-content: space-between;
          gap: 14px; flex-wrap: wrap; margin-top: 16px;
        }
        .gs-tabs { display: flex; gap: 20px; }
        .gs-tab {
          background: none; border: 0; padding: 0 0 5px; cursor: pointer;
          font-family: var(--font-body); font-size: 13.5px; letter-spacing: 0.02em;
          color: var(--ink-soft); font-weight: 500;
          border-bottom: 1px solid transparent;
          transition: color .3s, border-color .3s;
        }
        .gs-tab:hover { color: var(--navy); }
        .gs-tab[data-active="true"] { color: var(--navy); border-bottom-color: var(--navy); font-weight: 700; }
        .gs-tab:focus-visible { outline: 1px solid var(--gold); outline-offset: 3px; }
        .gs-colors { font-size: 14px; letter-spacing: 0.01em; color: var(--ink-soft); }

        @media (max-width: 560px) {
          .gs-btn { width: 36px; height: 36px; }
          .gs-prev { left: 10px; }
          .gs-next { right: 10px; }
          .gs-tabs { gap: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .gs-btn { transition: none; }
        }
      `}</style>
    </div>
  );
}
