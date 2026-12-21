"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { INSTAGRAM_DM_URL, EXT } from "@/data/social";
import { FOUNDER_STORY, CORE_SPECS } from "@/data/story";

// 홈 히어로 — "스토리 퍼스트" 리뉴얼(2026-12-21).
// 영상·슬로건 중심의 럭셔리 톤 대신, 창업자가 직접 겪은 불편과 이유를 첫 화면에서 3초 안에 전달한다.
// ① 새 헤드라인(맨살 노출이 싫었다) ② 서브 스토리 ③ 27cm · 6cm · MADE IN KOREA 핵심 배지 ④ 구매/스토리 CTA
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function StoryHero() {
  const [line1, line2, line3] = FOUNDER_STORY.headline;
  const mark = FOUNDER_STORY.highlight;
  const at = line2.indexOf(mark);
  const pre = at >= 0 ? line2.slice(0, at) : "";
  const post = at >= 0 ? line2.slice(at + mark.length) : "";

  return (
    <section id="hero" className="sh">
      <div className="sh-copy">
        <motion.span
          className="eyebrow sh-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {FOUNDER_STORY.eyebrow} <span aria-hidden>·</span> 창업자 이야기
        </motion.span>

        <motion.h1
          className="sh-h1"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
        >
          {line1}
          <br />
          {at >= 0 ? (
            <>
              {pre}
              <span className="sh-mark">{mark}</span>
              {post}
            </>
          ) : (
            line2
          )}
          <br />
          {line3}
        </motion.h1>

        <motion.p
          className="sh-lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
        >
          {FOUNDER_STORY.lead}
        </motion.p>

        <motion.div
          className="sh-badges"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          aria-label="VERNY 핵심 스펙"
        >
          {CORE_SPECS.map((s) => (
            <div key={s.key} className="sh-badge">
              {s.unit ? (
                <div className="sh-num">
                  {s.figure}
                  <span className="sh-unit">{s.unit}</span>
                </div>
              ) : (
                <div className="sh-num sh-num-word">{s.figure}</div>
              )}
              <div className="sh-badge-label">{s.badgeLabel}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="sh-cta cta-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.54, ease: EASE }}
        >
          <a href="#product" className="btn sh-btn-primary">
            VERNY 양말 보기
          </a>
          <a href="#why" className="btn btn-ghost">
            내가 만든 이유
          </a>
        </motion.div>

        <motion.a
          href={INSTAGRAM_DM_URL}
          {...EXT}
          className="sh-dm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.68 }}
        >
          구매 문의는 Instagram DM으로 <span aria-hidden>→</span>
        </motion.a>
      </div>

      <motion.div
        className="sh-vis"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div
          className="sh-vis-in"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <Image
            src={FOUNDER_STORY.heroImage}
            alt={FOUNDER_STORY.heroImageAlt}
            fill
            priority
            sizes="(max-width: 1080px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: "46% 52%" }}
          />
        </motion.div>
        <div className="sh-note">
          <strong>{FOUNDER_STORY.note}</strong>
          <span>{FOUNDER_STORY.noteSub}</span>
        </div>
      </motion.div>

      <style>{`
        .sh {
          display: grid;
          grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
          min-height: 100vh;
          background: var(--cream);
          position: relative;
        }
        .sh-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: clamp(40px, 5.4vw, 96px);
          padding-right: clamp(28px, 4vw, 72px);
        }
        .sh-eyebrow { color: var(--gold); letter-spacing: 0.24em; }
        .sh-h1 {
          font-family: var(--font-body);
          font-weight: 800;
          font-size: clamp(32px, 4vw, 58px);
          line-height: 1.24;
          letter-spacing: -0.025em;
          color: var(--navy-deep);
          margin: 18px 0 0;
          word-break: keep-all;
        }
        .sh-mark {
          background: linear-gradient(180deg, transparent 58%, rgba(176, 137, 79, 0.42) 58%);
          padding: 0 3px;
        }
        .sh-lead {
          max-width: 34em;
          margin: 26px 0 0;
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.92;
          color: #3d434d;
          font-weight: 400;
          word-break: keep-all;
        }
        .sh-badges {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-top: clamp(26px, 3vw, 40px);
          width: 100%;
          max-width: 560px;
        }
        .sh-badge {
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding: 15px 14px 13px;
          background: #fff;
          border: 1px solid rgba(27, 42, 74, 0.14);
          border-top: 3px solid var(--navy);
          border-radius: 2px;
        }
        .sh-num {
          display: flex;
          align-items: baseline;
          font-size: clamp(23px, 2.3vw, 32px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.02em;
          color: var(--navy-deep);
          font-variant-numeric: tabular-nums;
          min-height: 32px;
        }
        .sh-unit {
          font-size: 0.5em;
          font-weight: 700;
          letter-spacing: 0;
          margin-left: 3px;
          color: var(--navy);
        }
        .sh-num-word {
          font-size: clamp(11.5px, 1vw, 14.5px);
          font-weight: 800;
          letter-spacing: 0.07em;
          line-height: 1.22;
          align-items: center;
          white-space: normal;
          word-break: keep-all;
        }
        .sh-badge-label {
          font-size: clamp(11px, 0.95vw, 12.5px);
          font-weight: 500;
          color: var(--ink-soft);
          letter-spacing: 0.01em;
          line-height: 1.35;
        }
        .sh-cta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: clamp(26px, 3vw, 38px);
        }
        .sh-btn-primary {
          background: var(--navy);
          border-color: var(--navy);
          color: #fff;
        }
        .sh-btn-primary:hover { background: var(--gold); border-color: var(--gold); }
        .sh-dm {
          margin-top: 18px;
          font-size: 12.5px;
          letter-spacing: 0.04em;
          color: var(--ink-soft);
          border-bottom: 1px solid rgba(106, 106, 100, 0.4);
          padding-bottom: 2px;
          transition: color 0.25s, border-color 0.25s;
        }
        .sh-dm:hover { color: var(--navy); border-color: var(--navy); }

        .sh-vis {
          position: relative;
          overflow: hidden;
          background: #d8d3c7;
          min-height: 480px;
        }
        .sh-vis-in { position: absolute; inset: 0; }
        .sh-note {
          position: absolute;
          left: clamp(14px, 2vw, 26px);
          right: clamp(14px, 2vw, 26px);
          bottom: clamp(14px, 2vw, 26px);
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 13px 18px 12px;
          background: rgba(255, 255, 255, 0.93);
          border-left: 3px solid var(--gold);
          -webkit-backdrop-filter: blur(6px);
          backdrop-filter: blur(6px);
          color: var(--navy-deep);
        }
        .sh-note strong {
          font-size: clamp(13.5px, 1.15vw, 15.5px);
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.45;
          word-break: keep-all;
        }
        .sh-note span {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: var(--gold);
          font-weight: 500;
        }

        @media (max-width: 1080px) {
          .sh { grid-template-columns: 1fr; min-height: 0; }
          .sh-vis { aspect-ratio: 16 / 10; min-height: 0; }
        }
        @media (max-width: 900px) {
          .sh-copy { padding: 84px 22px 38px; }
          .sh-vis { aspect-ratio: 4 / 4.3; }
          .sh-lead { margin-top: 20px; }
        }
        @media (max-width: 420px) {
          .sh-badges { gap: 7px; }
          .sh-badge { padding: 12px 10px 11px; }
          .sh-num-word { font-size: 10.5px; letter-spacing: 0.02em; }
        }
      `}</style>
    </section>
  );
}
