import Image from "next/image";
import Reveal from "./Reveal";
import SelfCheck from "./SelfCheck";

// Why VERNY — 브랜드 탄생 계기(직군·상황별 발목 노출 NG) → 공감 → 비교 → 셀프 체크 → 구매·B2B 문의
const CASES: { key: string; role: string; line: string }[] = [
  { key: "dealer", role: "수입차 딜러", line: "고객은 계약서보다 먼저, 맞은편에 앉은 당신의 발목을 봅니다." },
  { key: "tax", role: "회계사 · 세무사", line: "숫자는 완벽한데, 바지 밑단 아래 정강이가 드러나 있다면." },
  { key: "lawyer", role: "변호사", line: "신뢰를 설득하는 자리에서 디테일 하나가 무게를 덜어냅니다." },
  { key: "funeral", role: "장례식장 조문", line: "가장 조심스러운 자리, 드러난 맨살은 결례로 비칠 수 있습니다." },
  { key: "doctor", role: "의사", line: "환자의 눈높이에서 보이는 것은 가운이 아니라 발목입니다." },
  { key: "executive", role: "임원 · PB", line: "VIP 앞에서 다리를 꼬는 순간, 품격이 그대로 드러납니다." },
];

const COMPARE: [string, string, string][] = [
  ["길이", "복숭아뼈 위에서 끝나 앉으면 맨살 노출", "종아리까지 올라오는 장목 설계"],
  ["밀착", "오후면 흘러내려 발목에 주름", "립 9:2 조직 · 라이크라 3%로 종일 고정"],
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

        {/* 2. 공감 — 직군·상황별 NG 6컷 + 발목 확대 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(320px,100%), 1fr))", gap: "clamp(16px,2.2vw,28px)" }}>
          {CASES.map((c, i) => (
            <Reveal key={c.key} delay={(i % 3) * 0.08}>
              <figure style={{ margin: 0 }}>
                <div style={{ position: "relative", aspectRatio: "3/2", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
                  <Image
                    src={`/lib/ng/${c.key}.webp`}
                    alt={`${c.role} — 다리를 꼬고 앉았을 때 짧은 양말로 발목이 드러난 NG 예시`}
                    fill
                    sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 360px"
                    style={{ objectFit: "cover" }}
                  />
                  <span style={{ position: "absolute", top: 12, left: 12, padding: "4px 10px", fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: "#fff", background: "rgba(150,30,30,0.9)", borderRadius: 2 }}>
                    NG
                  </span>
                  {/* 발목 확대 인셋 */}
                  <div style={{ position: "absolute", top: 10, right: 10, width: "34%", aspectRatio: "1", borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(150,30,30,0.9)", boxShadow: "0 6px 18px rgba(0,0,0,.35)" }}>
                    <Image src={`/lib/ng/${c.key}-ankle.webp`} alt="" fill sizes="140px" style={{ objectFit: "cover" }} />
                  </div>
                </div>
                <figcaption style={{ padding: "14px 2px 0" }}>
                  <b style={{ fontSize: 14.5, fontWeight: 600, color: "var(--navy)" }}>
                    {String(i + 1).padStart(2, "0")} · {c.role}
                  </b>
                  <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.65, color: "var(--ink-soft)" }}>“{c.line}”</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* 3. 비교 — 일반 양말 vs VERNY */}
        <Reveal>
          <div style={{ marginTop: "clamp(56px,7vw,96px)" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <span className="eyebrow">The Difference</span>
              <h3 className="serif" style={{ fontSize: "clamp(22px,2.8vw,32px)", fontWeight: 500, color: "var(--navy)", marginTop: 8 }}>
                같은 자세, 다른 인상
              </h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(10px,2vw,24px)" }}>
              {[
                { src: "/lib/ng/lawyer-ankle.webp", tag: "일반 단목 양말", ok: false, alt: "다리를 꼬자 짧은 양말 위로 맨살이 드러난 모습" },
                { src: "/lib/foot/sb5-derby-navy.webp", tag: "VERNY 장목 드레스 삭스", ok: true, alt: "다리를 꼬아도 네이비 장목 양말이 종아리까지 덮은 모습" },
              ].map((x) => (
                <figure key={x.tag} style={{ margin: 0 }}>
                  <div style={{ position: "relative", aspectRatio: "1", overflow: "hidden", borderRadius: 2, border: `2px solid ${x.ok ? "var(--gold)" : "rgba(150,30,30,0.7)"}` }}>
                    <Image src={x.src} alt={x.alt} fill sizes="(max-width: 900px) 46vw, 540px" style={{ objectFit: "cover" }} />
                    <span style={{ position: "absolute", left: 8, bottom: 8, right: 8, width: "fit-content", padding: "5px 10px", fontSize: "clamp(10.5px,1.4vw,12px)", fontWeight: 600, letterSpacing: "0.06em", color: "#fff", background: x.ok ? "rgba(20,32,60,0.88)" : "rgba(150,30,30,0.9)", borderRadius: 2 }}>
                      {x.ok ? "OK · " : "NG · "}{x.tag}
                    </span>
                  </div>
                </figure>
              ))}
            </div>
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
