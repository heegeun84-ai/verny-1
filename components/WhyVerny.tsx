import Image from "next/image";
import Reveal from "./Reveal";
import SelfCheck from "./SelfCheck";

// Why VERNY — 브랜드 탄생 계기(직군·상황별 발목 노출 NG) → 공감 → 비교 → 셀프 체크 → DM·B2B 문의
// NG 모자이크 — 구도를 섞는다: 와이드 전경 · 세로 인물 · 발목 접사 · 하체 파노라마 · 텍스트 타일
type Tile = { key: string; role: string; line: string; src?: string; cls: string; pos?: string; inset?: boolean };
const TILES: Tile[] = [
  { key: "dealer", role: "수입차 딜러", line: "고객은 계약서보다 먼저, 맞은편에 앉은 당신의 발목을 봅니다.", src: "/lib/ng/dealer.webp", cls: "ng-w2 ng-h2", inset: true },
  { key: "doctor", role: "의사", line: "환자의 눈높이에서 보이는 것은 가운이 아니라 발목입니다.", src: "/lib/ng/doctor-portrait.webp", cls: "ng-h2" },
  { key: "tax", role: "회계사 · 세무사", line: "숫자는 완벽한데, 정강이가 드러나 있다면.", src: "/lib/ng/tax-macro.webp", cls: "" },
  { key: "executive", role: "임원 · PB", line: "VIP 앞에서 다리를 꼬는 순간, 품격이 그대로 드러납니다.", src: "/lib/ng/executive-wide.webp", cls: "ng-w2", pos: "50% 70%" },
  { key: "lawyer", role: "변호사", line: "신뢰를 설득하는 자리, 디테일 하나가 무게를 덜어냅니다.", src: "/lib/ng/lawyer-macro.webp", cls: "" },
  { key: "sales", role: "보험설계사 · 영업직", line: "고객의 거실 소파, 상담 테이블, 계약서 앞. 하루에도 몇 번씩 마주 앉는 사람의 발목은 생각보다 자주 보입니다.", cls: "ng-w2" },
];

const COMPARE: [string, string, string][] = [
  ["길이", "기장이 짧아 앉으면 바지 밑단 아래로 맨살 노출", "종아리까지 올라오는 장목 설계"],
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

        {/* 2. 공감 — 직군별 NG, 구도를 섞은 모자이크 */}
        <div className="ng-bento">
          {TILES.map((t, i) => (
            <Reveal key={t.key} delay={(i % 3) * 0.06} className={t.cls} style={{ minHeight: 0 }}>
              {t.src ? (
                <figure style={{ margin: 0, position: "relative", height: "100%", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
                  <Image
                    src={t.src}
                    alt={`${t.role} — 양말이 짧거나 흘러내려 발목 맨살이 드러난 NG 예시`}
                    fill
                    sizes={t.cls.includes("ng-w2") ? "(max-width: 700px) 92vw, 720px" : "(max-width: 700px) 46vw, 360px"}
                    style={{ objectFit: "cover", objectPosition: t.pos ?? "50% 50%" }}
                  />
                  <span className="ng-badge">NG</span>
                  {t.inset && (
                    <div style={{ position: "absolute", top: 12, right: 12, width: "26%", aspectRatio: "1", borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(150,30,30,0.9)", boxShadow: "0 6px 18px rgba(0,0,0,.35)" }}>
                      <Image src={`/lib/ng/${t.key}-ankle.webp`} alt="" fill sizes="180px" style={{ objectFit: "cover" }} />
                    </div>
                  )}
                  <figcaption className="ng-cap">
                    <b>{t.role}</b>
                    <span>{t.line}</span>
                  </figcaption>
                </figure>
              ) : (
                <div style={{ height: "100%", boxSizing: "border-box", padding: "clamp(20px,3vw,36px)", background: "var(--navy)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, borderRadius: 2 }}>
                  <span style={{ alignSelf: "flex-start", padding: "4px 10px", fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, background: "rgba(150,30,30,0.9)", borderRadius: 2 }}>NG</span>
                  <b className="serif" style={{ fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 500 }}>{t.role}</b>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,.82)" }}>{t.line}</p>
                </div>
              )}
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
                { src: "/lib/ng/lawyer-ankle.webp", tag: "짧은 길이 · 흘러내린 양말", ok: false, alt: "양말이 짧거나 흘러내려 다리를 꼬자 맨살이 드러난 모습" },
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
