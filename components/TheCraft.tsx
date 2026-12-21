import Image from "next/image";
import Reveal from "./Reveal";
import { CORE_SPECS } from "@/data/story";

// THE CRAFT — "스토리 퍼스트" 리뉴얼(2026-12-21): 3대 스펙 디테일.
// 27cm(최적의 길이) · 6cm(와이드 밴드) · MADE IN KOREA(국내 직접 생산)를 숫자 카드로 보여 준다.
function Figure({ figure, unit }: { figure: string; unit?: string }) {
  if (unit) {
    return (
      <div className="craft-figure">
        {figure}
        <span className="craft-unit">{unit}</span>
      </div>
    );
  }
  const cut = figure.lastIndexOf(" ");
  return (
    <div className="craft-figure craft-figure-word">
      {cut > 0 ? (
        <>
          {figure.slice(0, cut)}
          <br />
          {figure.slice(cut + 1)}
        </>
      ) : (
        figure
      )}
    </div>
  );
}

export default function TheCraft() {
  return (
    <section
      id="craft"
      className="section"
      style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto clamp(36px,5vw,60px)" }}>
            <span className="eyebrow">The Craft · 만든 방식</span>
            <h2
              className="serif"
              style={{ fontSize: "clamp(26px,3.4vw,40px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.35, margin: "12px 0 16px" }}
            >
              프리미엄이라는 말 대신,
              <br />
              세 개의 숫자로 말합니다.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}>
              27cm · 6cm · MADE IN KOREA.
              <br />
              직접 불편을 겪고 만든 양말이라, 기준도 명확합니다.
            </p>
          </div>
        </Reveal>

        <div className="craft-grid">
          {CORE_SPECS.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08} style={{ height: "100%" }}>
              <article className="craft-card">
                <div className="craft-media">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 900px) 92vw, 360px"
                    style={{ objectFit: "cover", objectPosition: s.objectPosition ?? "50% 50%" }}
                  />
                  <span className="craft-no" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <div className="craft-body">
                  <div className="craft-label">{s.label}</div>
                  <Figure figure={s.figure} unit={s.unit} />
                  <h3 className="craft-title">{s.title}</h3>
                  <p className="craft-desc">{s.body}</p>
                  <div className="craft-meta">{s.meta}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="craft-foot">
            세 가지 기준을 통과한 양말은 블랙 · 다크네이비 · 차콜 · 브라운 4컬러로 만나실 수 있습니다.
            <a href="#product"> 컬렉션 보기 →</a>
          </p>
        </Reveal>
      </div>

      <style>{`
        .craft-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); align-items: stretch; }
        .craft-card { height: 100%; display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 2px; overflow: hidden; transition: box-shadow .35s, transform .35s; }
        .craft-card:hover { box-shadow: 0 18px 40px rgba(20, 33, 61, 0.10); transform: translateY(-2px); }
        .craft-media { position: relative; aspect-ratio: 4 / 3; background: #e7e3d8; overflow: hidden; }
        .craft-no { position: absolute; top: 12px; left: 12px; z-index: 1; background: var(--navy-deep); color: #fff; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; padding: 5px 9px; line-height: 1; }
        .craft-body { display: flex; flex-direction: column; gap: 10px; padding: clamp(20px, 2.4vw, 30px); flex: 1; }
        .craft-label { font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); font-weight: 500; }
        .craft-figure { font-size: clamp(46px, 4.6vw, 66px); font-weight: 800; line-height: 1; letter-spacing: -0.02em; color: var(--navy-deep); font-variant-numeric: tabular-nums; margin-top: 2px; }
        .craft-unit { font-size: 0.46em; font-weight: 700; letter-spacing: 0; margin-left: 4px; color: var(--navy); }
        .craft-figure-word { font-size: clamp(27px, 2.6vw, 38px); letter-spacing: 0.01em; line-height: 1.12; }
        .craft-title { font-size: clamp(16.5px, 1.5vw, 19.5px); font-weight: 700; line-height: 1.5; letter-spacing: -0.015em; color: var(--navy-deep); margin: 4px 0 0; text-wrap: balance; }
        .craft-desc { font-size: 14px; line-height: 1.85; color: var(--ink-soft); margin: 0; flex: 1; }
        .craft-meta { padding-top: 12px; border-top: 1px solid var(--line); font-size: 10.5px; letter-spacing: 0.12em; color: var(--ink-soft); text-transform: uppercase; }
        .craft-foot { margin: clamp(30px, 4vw, 46px) 0 0; text-align: center; font-size: 14px; line-height: 1.8; color: var(--ink-soft); }
        .craft-foot a { color: var(--navy); font-weight: 600; border-bottom: 1px solid rgba(27, 42, 74, 0.4); padding-bottom: 2px; transition: color .25s, border-color .25s; }
        .craft-foot a:hover { color: var(--gold); border-color: var(--gold); }
        @media (max-width: 900px) {
          .craft-grid { grid-template-columns: 1fr; }
          .craft-media { aspect-ratio: 16 / 9; }
        }
      `}</style>
    </section>
  );
}
