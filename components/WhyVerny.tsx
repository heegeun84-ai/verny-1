import Image from "next/image";
import Reveal from "./Reveal";

// Why VERNY — 직군·상황별 발목 노출 NG 6컷 → B2B·답례품 문의(#partnership)로 연결
const CASES: { src: string; role: string; scene: string }[] = [
  { src: "/lib/ng/dealer.webp", role: "수입차 딜러", scene: "상담석에서 다리를 꼬는 순간" },
  { src: "/lib/ng/tax.webp", role: "회계사 · 세무사", scene: "고객 미팅 중 의자에 기대어" },
  { src: "/lib/ng/lawyer.webp", role: "변호사", scene: "의뢰인과 마주 앉은 집무실" },
  { src: "/lib/ng/funeral.webp", role: "장례식장 조문", scene: "가장 격식이 필요한 자리" },
  { src: "/lib/ng/doctor.webp", role: "의사", scene: "진료실, 환자의 시선 높이" },
  { src: "/lib/ng/executive.webp", role: "임원 · PB", scene: "VIP 응대와 자산 상담" },
];

export default function WhyVerny() {
  return (
    <section id="why" className="section" style={{ borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto clamp(36px,5vw,56px)" }}>
            <span className="eyebrow">Why VERNY</span>
            <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.35, margin: "12px 0 18px" }}>
              왜 비즈니스 드레스 삭스인가
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}>
              다리 꼬고 앉는 순간, 프로의 인상이 완성되거나 무너집니다.
              <br />
              VERNY는 발목 노출 없는 롱호스/장목 설계로 수트의 품격을 지킵니다.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px,100%), 1fr))", gap: "clamp(14px,2vw,24px)" }}>
          {CASES.map((c, i) => (
            <Reveal key={c.src} delay={(i % 3) * 0.08}>
              <figure style={{ margin: 0 }}>
                <div style={{ position: "relative", aspectRatio: "3/2", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
                  <Image
                    src={c.src}
                    alt={`${c.role} — 다리를 꼬고 앉았을 때 짧은 양말로 발목이 드러난 NG 예시`}
                    fill
                    sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 360px"
                    style={{ objectFit: "cover" }}
                  />
                  <span style={{ position: "absolute", top: 12, left: 12, padding: "4px 10px", fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: "#fff", background: "rgba(150,30,30,0.88)", borderRadius: 2 }}>
                    NG
                  </span>
                </div>
                <figcaption style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, padding: "12px 2px 0", flexWrap: "wrap" }}>
                  <b style={{ fontSize: 14.5, fontWeight: 600, color: "var(--navy)" }}>{String(i + 1).padStart(2, "0")} · {c.role}</b>
                  <span style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>{c.scene}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ marginTop: "clamp(40px,5vw,64px)", padding: "clamp(24px,3vw,36px)", border: "1px solid var(--line)", background: "var(--paper-2)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <span className="eyebrow">OK · VERNY</span>
              <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.75, color: "var(--ink)" }}>
                종아리까지 올라오는 장목 설계 · 립 9:2 조직 · 블랙 · 다크네이비 · 차콜 · 브라운 4컬러.
                <br />
                임직원 선물과 VIP 답례품, 매장 입점을 함께 상담해 드립니다.
              </p>
            </div>
            <a href="#partnership" className="btn btn-gold">B2B · 답례품 문의</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
