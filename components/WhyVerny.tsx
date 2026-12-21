import { existsSync } from "node:fs";
import { join } from "node:path";
import Reveal from "./Reveal";
import SelfCheck from "./SelfCheck";
import BeforeAfter, { type Scene } from "./BeforeAfter";
import LengthDiagram from "./LengthDiagram";

// WHY VERNY — "스토리 퍼스트" 리뉴얼(2026-12-21): 공감(다리 꼬았을 때 맨살 노출) → 직관 비교 → 해결(27cm 장목).
// 전후 비교 장면 — public/lib/why/{key}-before.webp · {key}-after.webp 가 둘 다 있는 장면만 노출.
const has = (src: string) => existsSync(join(process.cwd(), "public", src));
const SCENES: Scene[] = [
  { key: "cafe", label: "카페 테라스", caption: "카페 테라스에서 다리를 꼬고 앉은 남성" },
  { key: "wedding", label: "혼주석", caption: "예식장 혼주석에 앉은 아버지" },
  { key: "sales", label: "고객 상담", caption: "상담실에서 고객과 마주 앉은 세일즈맨" },
  { key: "stage", label: "강연 · 패널", caption: "세미나 무대 스툴에 앉아 발표하는 연사" },
  { key: "youtube", label: "인터뷰 촬영", caption: "유튜브 인터뷰 스튜디오에서 다리를 꼬고 대화하는 출연자" },
]
  .map((x) => ({ ...x, before: `/lib/why/${x.key}-before.webp`, after: `/lib/why/${x.key}-after.webp` }))
  .filter((x) => has(x.before) && has(x.after));

const COMPARE: { k: string; before: string; after: string }[] = [
  { k: "길이", before: "23~25cm — 앉으면 바지 밑단 아래로 맨살 노출", after: "27cm — 종아리까지 덮는 장목 설계" },
  { k: "밴드", before: "좁은 밴드가 조이거나, 늘어나 흘러내림", after: "6cm 와이드 밴드 · 9×2 립 · 라이크라 3%로 종일 고정" },
  { k: "인상", before: "캐주얼 · 무심함", after: "수트와 구두를 잇는 단정한 라인" },
];

export default function WhyVerny() {
  return (
    <section id="why" className="section" style={{ borderTop: "1px solid var(--line)", background: "var(--paper)", wordBreak: "keep-all" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        {/* 1. 공감 — 창업자도 똑같이 겪었던 장면 */}
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto clamp(36px,5vw,56px)" }}>
            <span className="eyebrow">Why VERNY · 공감</span>
            <h2 className="serif" style={{ fontSize: "clamp(26px,3.4vw,40px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.35, margin: "12px 0 18px" }}>
              그 장면,
              <br />
              저도 너무 싫었습니다.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}>
              바쁘게 뛰어다니며 15년 넘게 구두를 신었습니다.
              <br />
              다리를 꼬면 바지 밑단 아래로 맨살과 다리털이 보이고, 오후만 되면 양말이 발목까지 흘러내렸습니다.
              <br />
              좋은 정장도 양말 한 켤레에서 무너지는 순간이 있었습니다.
            </p>
          </div>
        </Reveal>

        {/* 2. 직관 비교 — 시중 짧은 양말 vs VERNY 27cm */}
        <Reveal>
          <div>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <span className="eyebrow">The Difference</span>
              <h3 className="serif" style={{ fontSize: "clamp(22px,2.8vw,32px)", fontWeight: 500, color: "var(--navy)", marginTop: 8 }}>
                같은 자세, 다른 인상
              </h3>
            </div>
            {SCENES.length > 0 && <BeforeAfter scenes={SCENES} />}

            <dl className="wv-cmp">
              <div className="wv-row wv-head">
                <span aria-hidden />
                <span className="wv-b-col">시중 일반 양말</span>
                <span className="wv-a-col">VERNY 27cm</span>
              </div>
              {COMPARE.map((r) => (
                <div key={r.k} className="wv-row">
                  <dt>{r.k}</dt>
                  <dd className="wv-b">{r.before}</dd>
                  <dd className="wv-a">{r.after}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* 3. 도식 — 양말 길이를 0~30cm 자로 비교 */}
        <Reveal>
          <LengthDiagram />
        </Reveal>

        {/* 4. 셀프 체크 + 행동 유도 */}
        <Reveal>
          <div className="grid-2" style={{ marginTop: "clamp(48px,6vw,80px)", gap: "clamp(24px,4vw,56px)", alignItems: "center" }}>
            <div>
              <span className="eyebrow">For Professionals</span>
              <p className="serif" style={{ fontSize: "clamp(20px,2.4vw,28px)", lineHeight: 1.5, color: "var(--navy)", margin: "10px 0 16px" }}>
                “나도 저랬던 것 같은데?”
                <br />
                그 생각이 들었다면, 이미 보였던 겁니다.
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}>
                블랙 · 다크네이비 · 차콜 · 브라운 4컬러. 수트 색에 맞춰 고르고, 임직원 선물과 VIP 답례품은
                기프트 박스 · 전용 쇼핑백 패키지로 상담해 드립니다.
              </p>
            </div>
            <SelfCheck />
          </div>
        </Reveal>
      </div>

      <style>{`
        .wv-cmp { margin: 28px 0 0; border-top: 1px solid var(--navy); }
        .wv-row { display: grid; grid-template-columns: minmax(48px, 84px) 1fr 1fr; gap: 12px 20px; padding: 15px 0; border-bottom: 1px solid var(--line); font-size: 14px; line-height: 1.65; align-items: start; }
        .wv-head { padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; }
        .wv-b-col { color: var(--alert); font-weight: 600; }
        .wv-a-col { color: var(--navy); font-weight: 700; }
        .wv-row dt { font-size: 11.5px; letter-spacing: 0.14em; color: var(--gold); padding-top: 3px; font-weight: 500; }
        .wv-b { margin: 0; color: var(--ink-soft); }
        .wv-a { margin: 0; color: var(--navy); font-weight: 600; }
        @media (max-width: 640px) {
          .wv-row { grid-template-columns: 40px 1fr 1fr; gap: 8px 12px; font-size: 12.5px; padding: 13px 0; }
          .wv-head { font-size: 10px; letter-spacing: 0.1em; }
        }
      `}</style>
    </section>
  );
}
