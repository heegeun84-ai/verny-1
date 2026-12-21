"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { INSTAGRAM_DM_URL, EXT } from "@/data/social";
import { FOUNDER_STORY, CORE_SPECS } from "@/data/story";
import { Rich } from "./Rich";

// 홈 히어로 — "스토리 퍼스트" 리뉴얼 2차 수정(2026-12-21).
// ① 창업자 스토리 헤드라인(맨살 볼드+하이라이트) ② 서브 스토리(핵심 구절 하이라이트)
// ③ 27cm · 6cm · MADE IN KOREA 스펙 한 줄(박스 나열 대신 단정한 구분선)
// ④ 이미지 — AI 생성 컷을 빼고, 실제 VERNY 차콜 양말의 9×2 립·6cm 와이드 밴드 확대 실사로 교체.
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
        <motion.p
          className="sh-label"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {FOUNDER_STORY.label}
        </motion.p>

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
          <Rich text={FOUNDER_STORY.lead} />
        </motion.p>

        <motion.div
          className="sh-specs"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          aria-label="VERNY 핵심 스펙"
        >
          {CORE_SPECS.map((s) => (
            <div key={s.key} className="sh-spec">
              {s.unit ? (
                <span className="sh-num">
                  {s.figure}
                  <span className="sh-unit">{s.unit}</span>
                </span>
              ) : (
                <span className="sh-num sh-num-word">{s.figure}</span>
              )}
              <span className="sh-spec-label">{s.badgeLabel}</span>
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
          transition={{ duration: 0.8, delay: 0.68, ease: EASE }}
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
            style={{ objectFit: "cover", objectPosition: "58% 50%" }}
          />
        </motion.div>
        <div className="sh-note">
          <span className="sh-note-tag">실제 제품 사진</span>
          <strong>{FOUNDER_STORY.note}</strong>
          <span className="sh-note-sub">{FOUNDER_STORY.noteSub}</span>
        </div>
      </motion.div>

      <style>{`
        .sh {
          display: grid;
          grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
          min-height: 100vh;
          background: var(--cream);
          position: relative;
        }
        .sh-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: clamp(40px, 5vw, 92px);
          padding-right: clamp(28px, 3.6vw, 64px);
        }
        .sh-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: 15px;
          font-weight: 600;
          color: var(--gold);
          letter-spacing: 0.01em;
        }
        .sh-label::before {
          content: "";
          display: inline-block;
          width: 22px;
          height: 1px;
          background: var(--gold);
        }
        .sh-h1 {
          font-family: var(--font-body);
          font-weight: 800;
          font-size: clamp(34px, 3.9vw, 58px);
          line-height: 1.26;
          letter-spacing: -0.025em;
          color: var(--navy-deep);
          margin: 16px 0 0;
          word-break: keep-all;
        }
        .sh-mark {
          background: linear-gradient(180deg, transparent 58%, rgba(176, 137, 79, 0.42) 58%);
          padding: 0 3px;
        }
        .sh-lead {
          max-width: 31em;
          margin: 26px 0 0;
          font-size: clamp(16.5px, 1.2vw, 18.5px);
          line-height: 1.85;
          color: #363d48;
          font-weight: 400;
          word-break: keep-all;
        }
        .sh-specs {
          display: flex;
          flex-wrap: wrap;
          width: 100%;
          max-width: 600px;
          margin-top: clamp(26px, 2.8vw, 38px);
          border-top: 1px solid rgba(27, 42, 74, 0.2);
          border-bottom: 1px solid rgba(27, 42, 74, 0.2);
        }
        .sh-spec {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding: 14px 24px 13px 0;
        }
        .sh-spec + .sh-spec {
          border-left: 1px solid rgba(27, 42, 74, 0.16);
          padding-left: 24px;
        }
        .sh-num {
          display: flex;
          align-items: baseline;
          font-size: clamp(25px, 2.2vw, 32px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--navy-deep);
          font-variant-numeric: tabular-nums;
        }
        .sh-unit {
          font-size: 0.5em;
          font-weight: 700;
          letter-spacing: 0;
          margin-left: 3px;
          color: var(--navy);
        }
        .sh-num-word {
          font-size: clamp(14.5px, 1.25vw, 18px);
          font-weight: 800;
          letter-spacing: 0.02em;
          line-height: 1.25;
          align-items: center;
          min-height: 36px;
          white-space: normal;
          word-break: keep-all;
        }
        .sh-spec-label {
          font-size: clamp(14px, 0.98vw, 15px);
          font-weight: 500;
          color: var(--ink-soft);
          letter-spacing: 0.01em;
          line-height: 1.4;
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
          margin-top: 20px;
          font-size: 15px;
          letter-spacing: 0.01em;
          color: var(--ink-soft);
          border-bottom: 1px solid rgba(106, 106, 100, 0.45);
          padding-bottom: 3px;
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
          gap: 5px;
          padding: 15px 20px 14px;
          background: rgba(255, 255, 255, 0.94);
          border-left: 3px solid var(--gold);
          -webkit-backdrop-filter: blur(6px);
          backdrop-filter: blur(6px);
          color: var(--navy-deep);
        }
        .sh-note-tag {
          font-size: 13px;
          font-weight: 600;
          color: var(--gold);
          letter-spacing: 0.02em;
        }
        .sh-note strong {
          font-size: clamp(16px, 1.2vw, 18.5px);
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.45;
          word-break: keep-all;
        }
        .sh-note-sub {
          font-size: clamp(14px, 0.98vw, 15px);
          color: var(--ink-soft);
          font-weight: 400;
          line-height: 1.5;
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
        @media (max-width: 560px) {
          .sh-h1 { font-size: clamp(30px, 9vw, 38px); }
          .sh-specs { border-bottom: none; }
          .sh-spec { flex: 1 1 30%; padding: 12px 10px 10px 0; }
          .sh-spec + .sh-spec { padding-left: 12px; }
          .sh-num { font-size: 24px; }
          .sh-num-word { font-size: 13px; min-height: 30px; }
          .sh-spec-label { font-size: 14px; }
          .sh-cta .btn { flex: 1 1 auto; justify-content: center; padding: 15px 18px; }
          .sh-note { padding: 13px 15px 12px; }
        }
      `}</style>
    </section>
  );
}
