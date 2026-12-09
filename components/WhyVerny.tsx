import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Reveal from "./Reveal";
import SelfCheck from "./SelfCheck";
import BeforeAfter, { type Scene } from "./BeforeAfter";

// Why VERNY — 브랜드 탄생 계기(직군·상황별 발목 노출 NG) → 공감 → 비교 → 셀프 체크 → DM·B2B 문의
// 전후 비교 장면 — public/lib/why/{key}-before.webp · {key}-after.webp 가 둘 다 있는 장면만 노출 (룩북과 같은 톤의 실사형)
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

const COMPARE: [string, string, string][] = [
  ["길이", "23~25cm — 앉으면 바지 밑단 아래로 맨살 노출", "27cm 장목 — 종아리까지 덮는 설계"],
  ["밀착", "시간이 지나면 흘러내려 발목에 주름 · 맨살 노출", "립 9:2 조직 · 라이크라 3%로 종일 고정"],
  ["인상", "캐주얼 · 무심함", "수트와 구두를 잇는 단정한 라인"],
];

export default function WhyVerny() {
  return (
    <section id="why" className="section" style={{ borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        {/* 1. 훅 — 브랜드 탄생 계기 */}
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto clamp(36px,5vw,56px)" }}>
            <span className="eyebrow">Why VERNY</span>
            <h2 className="serif" style={{ fontSize: "clamp(26px,3.4vw,40px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.35, margin: "12px 0 18px" }}>
              이 장면 때문에
              <br />
              VERNY를 만들었습니다.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}>
              다리 꼬고 앉는 순간, 프로의 인상이 완성되거나 무너집니다.
              <br />
              VERNY는 발목 노출 없는 롱호스/장목 설계로 수트의 품격을 지킵니다.
            </p>
          </div>
        </Reveal>

        {/* 3. 비교 — 일반 양말 vs VERNY */}
        <Reveal>
          <div style={{ marginTop: "clamp(56px,7vw,96px)" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <span className="eyebrow">The Difference</span>
              <h3 className="serif" style={{ fontSize: "clamp(22px,2.8vw,32px)", fontWeight: 500, color: "var(--navy)", marginTop: 8 }}>
                같은 자세, 다른 인상
              </h3>
            </div>
            {SCENES.length > 0 && <BeforeAfter scenes={SCENES} />}
            <dl style={{ margin: "24px 0 0", borderTop: "1px solid var(--line)" }}>
              {COMPARE.map(([k, a, b]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "minmax(56px,90px) 1fr 1fr", gap: 14, padding: "14px 0", borderBottom: "1px solid var(--line)", fontSize: 13.5, lineHeight: 1.6 }}>
                  <dt style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--gold)", paddingTop: 2 }}>{k}</dt>
                  <dd style={{ margin: 0, color: "var(--ink-soft)" }}>{a}</dd>
                  <dd style={{ margin: 0, color: "var(--navy)", fontWeight: 600 }}>{b}</dd>
                </div>
              ))}
            </dl>
          </div>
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
    </section>
  );
}
