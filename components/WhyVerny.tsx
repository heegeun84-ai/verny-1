import Image from "next/image";
import Reveal from "./Reveal";
import SelfCheck from "./SelfCheck";
import LengthDiagram from "./LengthDiagram";
import { Rich } from "./Rich";

// WHY VERNY — "스토리 퍼스트" 리뉴얼 2차 수정(2026-12-21).
// 1차의 AI 생성 전후 비교 사진(외국인 모델 카페 컷)은 실제 VERNY 양말(9×2 립)과 달라 제거하고,
// 실제 제품을 자연광에서 촬영한 실사 두 장(27cm 장목 · 9×2 립/6cm 와이드 밴드)으로 교체했다.
const COMPARE: { k: string; before: string; after: string }[] = [
  { k: "길이", before: "23~25cm — 앉으면 바지 밑단 아래로 맨살 노출", after: "**27cm** — 종아리까지 덮는 장목 설계" },
  { k: "밴드", before: "좁은 밴드가 조이거나, 늘어나 흘러내림", after: "**6cm 와이드 밴드** · 라이크라 3%로 종일 고정" },
  { k: "조직", before: "골 간격이 고르지 않은 얇은 골지", after: "굵은 골 9, 좁은 골 2가 반복되는 **9×2 립**" },
  { k: "인상", before: "캐주얼 · 무심함", after: "수트와 구두를 잇는 단정한 라인" },
];

export default function WhyVerny() {
  return (
    <section id="why" className="section" style={{ borderTop: "1px solid var(--line)", background: "var(--paper)", wordBreak: "keep-all" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        {/* 1. 공감 — 창업자도 똑같이 겪었던 장면 */}
        <Reveal>
          <div className="wv-intro">
            <span className="wv-label">왜 만들었나</span>
            <h2 className="serif wv-h2">
              그 장면,
              <br />
              저도 너무 싫었습니다.
            </h2>
            <p className="wv-lead">
              바쁘게 뛰어다니며 <mark className="hl">15년 넘게 구두</mark>를 신었습니다.
              <br />
              다리를 꼬면 바지 밑단 아래로 <mark className="hl">맨살과 다리털</mark>이 보이고, 오후만 되면 양말이 발목까지 흘러내렸습니다.
              <br />
              좋은 정장도 양말 한 켤레에서 무너지는 순간이 있었습니다.
            </p>
          </div>
        </Reveal>

        {/* 2. 실제 제품 실사 — 27cm 장목과 9×2 립 */}
        <Reveal>
          <div className="wv-real">
            <figure className="wv-fig">
              <div className="wv-fig-img">
                <Image
                  src="/lib/socks/u-navy.webp"
                  alt="VERNY 다크네이비 27cm 장목 드레스 삭스 실제 제품 사진"
                  fill
                  sizes="(max-width: 760px) 46vw, 420px"
                  style={{ objectFit: "cover", objectPosition: "50% 45%" }}
                />
              </div>
              <figcaption>
                <b>27cm 장목</b> — 종아리까지 안정적으로 덮어, 다리를 꼬아도 맨살이 보이지 않습니다.
              </figcaption>
            </figure>
            <figure className="wv-fig">
              <div className="wv-fig-img">
                <Image
                  src="/lib/socks/u-navy-detail.webp"
                  alt="VERNY 9×2 립 골지 조직과 6cm 와이드 밴드 확대 실사"
                  fill
                  sizes="(max-width: 760px) 46vw, 420px"
                  style={{ objectFit: "cover", objectPosition: "50% 40%" }}
                />
              </div>
              <figcaption>
                <b>9×2 립 · 6cm 와이드 밴드</b> — 굵은 골 9, 좁은 골 2가 반복되는 VERNY의 조직을 가까이에서.
              </figcaption>
            </figure>
          </div>
          <p className="wv-real-cap">실제 VERNY 제품을 자연광에서 촬영한 사진입니다.</p>
        </Reveal>

        {/* 3. 비교 — 시중 짧은 양말 vs VERNY 27cm */}
        <Reveal>
          <div className="wv-cmp-wrap">
            <h3 className="serif wv-h3">시중 양말과 무엇이 다른가</h3>
            <dl className="wv-cmp">
              <div className="wv-row wv-head">
                <span aria-hidden />
                <span className="wv-b-col">시중 일반 양말</span>
                <span className="wv-a-col">VERNY 27cm</span>
              </div>
              {COMPARE.map((r) => (
                <div key={r.k} className="wv-row">
                  <dt>{r.k}</dt>
                  <dd className="wv-b">
                    <span className="wv-tag wv-tag-b">시중 일반 양말</span>
                    <Rich text={r.before} />
                  </dd>
                  <dd className="wv-a">
                    <span className="wv-tag wv-tag-a">VERNY 27cm</span>
                    <Rich text={r.after} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* 4. 도식 — 양말 길이를 0~30cm 자로 비교 */}
        <Reveal>
          <LengthDiagram />
        </Reveal>

        {/* 5. 셀프 체크 + 행동 유도 */}
        <Reveal>
          <div className="wv-self grid-2" style={{ marginTop: "clamp(48px,6vw,80px)", gap: "clamp(24px,4vw,56px)", alignItems: "center" }}>
            <div>
              <p className="serif wv-quote">
                “나도 저랬던 것 같은데?”
                <br />
                그 생각이 들었다면, 이미 보였던 겁니다.
              </p>
              <p className="wv-self-p">
                블랙 · 다크네이비 · 차콜 · 브라운 4컬러. 수트 색에 맞춰 고르고, 임직원 선물과 VIP 답례품은
                기프트 박스 · 전용 쇼핑백 패키지로 상담해 드립니다.
              </p>
            </div>
            <SelfCheck />
          </div>
        </Reveal>
      </div>

      <style>{`
        .wv-intro { text-align: center; max-width: 780px; margin: 0 auto; }
        .wv-label { display: inline-block; font-size: 15px; font-weight: 600; color: var(--gold); letter-spacing: 0.01em; }
        .wv-h2 { font-size: clamp(28px, 3.6vw, 44px); font-weight: 500; color: var(--navy); line-height: 1.35; margin: 10px 0 20px; }
        .wv-lead { font-size: clamp(16.5px, 1.2vw, 18.5px); line-height: 1.9; color: #3a414c; font-weight: 400; margin: 0; }

        .wv-real { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 2.2vw, 30px); max-width: 900px; margin: clamp(36px, 4.5vw, 56px) auto 0; }
        .wv-fig { margin: 0; }
        .wv-fig-img { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border-radius: 2px; background: var(--paper-2); border: 1px solid var(--line); }
        .wv-fig figcaption { padding: 15px 2px 0; font-size: clamp(16px, 1.05vw, 17px); line-height: 1.7; color: var(--ink-soft); word-break: keep-all; }
        .wv-fig figcaption b { color: var(--navy-deep); font-weight: 700; }
        .wv-real-cap { text-align: center; margin: 14px 0 0; font-size: 14px; color: #8a857a; }

        .wv-cmp-wrap { margin-top: clamp(52px, 6vw, 84px); }
        .wv-h3 { text-align: center; font-size: clamp(23px, 2.8vw, 34px); font-weight: 500; color: var(--navy); margin: 0; }
        .wv-cmp { margin: 24px 0 0; border-top: 1.5px solid var(--navy); }
        .wv-row { display: grid; grid-template-columns: minmax(56px, 92px) 1fr 1fr; gap: 14px 24px; padding: 18px 0; border-bottom: 1px solid var(--line); font-size: clamp(16px, 1.1vw, 17px); line-height: 1.7; align-items: start; }
        .wv-head { padding: 13px 0; font-size: 14.5px; letter-spacing: 0.01em; }
        .wv-b-col { color: var(--alert); font-weight: 700; }
        .wv-a-col { color: var(--navy); font-weight: 700; }
        .wv-row dt { font-size: 15px; color: var(--gold); padding-top: 2px; font-weight: 700; }
        .wv-b { margin: 0; color: var(--ink-soft); }
        .wv-a { margin: 0; color: var(--navy-deep); font-weight: 500; }
        .wv-tag { display: none; }

        .wv-quote { font-size: clamp(21px, 2.4vw, 29px); line-height: 1.55; color: var(--navy); margin: 0 0 16px; }
        .wv-self-p { font-size: clamp(16px, 1.1vw, 17.5px); line-height: 1.85; color: var(--ink-soft); margin: 0; }

        @media (max-width: 640px) {
          .wv-real { grid-template-columns: 1fr 1fr; gap: 10px; }
          .wv-fig figcaption { font-size: 15px; padding-top: 12px; }
          .wv-cmp { margin-top: 18px; }
          .wv-head { display: none; }
          .wv-row { grid-template-columns: 1fr; gap: 6px; padding: 15px 0; font-size: 15.5px; line-height: 1.65; }
          .wv-row dt { font-size: 14px; padding-top: 0; }
          .wv-tag { display: inline-block; margin-right: 8px; padding: 2px 7px; border-radius: 999px; font-size: 12.5px; font-weight: 700; vertical-align: 1px; line-height: 1.4; }
          .wv-tag-b { background: #fbebe6; color: var(--alert); }
          .wv-tag-a { background: var(--navy); color: #fff; }
        }
      `}</style>
    </section>
  );
}
