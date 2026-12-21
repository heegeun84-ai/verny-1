import Image from "next/image";
import Reveal from "./Reveal";
import { CORE_SPECS } from "@/data/story";
import { Rich } from "./Rich";

// THE CRAFT — "스토리 퍼스트" 리뉴얼 2차 수정(2026-12-21).
// 1차의 똑같은 3단 박스·01/02/03 번호·영문 소문자 라벨을 걷어내고,
// 실제 VERNY 제품 실사와 큰 숫자를 좌우 교차 편집(에디토리얼)으로 담백하게 보여 준다.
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
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <Reveal>
          <div className="craft-head">
            <h2 className="serif">
              프리미엄이라는 말 대신,
              <br />
              세 가지 기준으로 말합니다.
            </h2>
            <p>
              <mark className="hl">27cm</mark> · <mark className="hl">6cm</mark> · <mark className="hl">MADE IN KOREA</mark>.
              <br />
              직접 불편을 겪고 만든 양말이라, 기준도 명확합니다.
            </p>
          </div>
        </Reveal>

        <div className="craft-rows">
          {CORE_SPECS.map((s, i) => (
            <Reveal key={s.key}>
              <article className={`craft-row${i % 2 ? " craft-row-rev" : ""}`}>
                <div className="craft-media">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 820px) 92vw, 440px"
                    style={{ objectFit: "cover", objectPosition: s.objectPosition ?? "50% 50%" }}
                  />
                </div>
                <div className="craft-body">
                  <Figure figure={s.figure} unit={s.unit} />
                  <h3 className="craft-title">{s.title}</h3>
                  <p className="craft-desc">
                    <Rich text={s.body} />
                  </p>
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
        .craft-head { text-align: center; max-width: 760px; margin: 0 auto; }
        .craft-head h2 { font-size: clamp(28px, 3.6vw, 44px); font-weight: 500; color: var(--navy); line-height: 1.35; margin: 0 0 18px; }
        .craft-head p { font-size: clamp(16.5px, 1.15vw, 18px); line-height: 1.85; color: #3a414c; margin: 0; }

        .craft-rows { margin-top: clamp(34px, 4.5vw, 56px); }
        .craft-row { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); gap: clamp(26px, 4.5vw, 68px); align-items: center; padding: clamp(30px, 4vw, 52px) 0; border-top: 1px solid var(--line); }
        .craft-row-rev .craft-media { order: 2; }
        .craft-media { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border-radius: 2px; background: #e7e3d8; border: 1px solid var(--line); }
        .craft-body { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
        .craft-figure { font-size: clamp(50px, 4.6vw, 68px); font-weight: 800; line-height: 1.05; letter-spacing: -0.02em; color: var(--navy-deep); font-variant-numeric: tabular-nums; }
        .craft-unit { font-size: 0.46em; font-weight: 700; letter-spacing: 0; margin-left: 4px; color: var(--navy); }
        .craft-figure-word { font-size: clamp(30px, 2.9vw, 42px); letter-spacing: 0.01em; line-height: 1.15; }
        .craft-title { font-size: clamp(20px, 1.75vw, 24px); font-weight: 700; line-height: 1.45; letter-spacing: -0.015em; color: var(--navy-deep); margin: 2px 0 0; text-wrap: balance; }
        .craft-desc { font-size: clamp(16px, 1.15vw, 17.5px); line-height: 1.85; color: #3a414c; margin: 0; }
        .craft-meta { margin-top: 6px; padding-top: 14px; border-top: 1px solid var(--line); width: 100%; font-size: 14.5px; letter-spacing: 0.01em; color: var(--ink-soft); line-height: 1.5; }
        .craft-foot { margin: clamp(34px, 4vw, 52px) 0 0; padding-top: clamp(26px, 3vw, 36px); border-top: 1px solid var(--line); text-align: center; font-size: clamp(16px, 1.05vw, 17px); line-height: 1.8; color: var(--ink-soft); }
        .craft-foot a { color: var(--navy); font-weight: 700; border-bottom: 1px solid rgba(27, 42, 74, 0.4); padding-bottom: 2px; transition: color .25s, border-color .25s; }
        .craft-foot a:hover { color: var(--gold); border-color: var(--gold); }

        @media (max-width: 820px) {
          .craft-row { grid-template-columns: 1fr; gap: 22px; }
          .craft-row-rev .craft-media { order: 0; }
          .craft-media { aspect-ratio: 4 / 4.4; }
          .craft-title { font-size: 20px; }
        }
      `}</style>
    </section>
  );
}
