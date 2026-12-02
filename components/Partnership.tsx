import Image from "next/image";
import Reveal from "./Reveal";
import { INSTAGRAM_DM_URL, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_NAME, EXT } from "@/data/social";

// B2B · 입점 & 답례품 안내 — Contact 섹션 바로 위. 연락처는 data/social.ts 단일 소스.
const POINTS: [string, string][] = [
  ["패키지 구성", "고급 선물박스 + 전용 쇼핑백 + 맞춤 인사 카드 지원"],
  ["입점 · 제휴", "오프라인 매장 시딩 / 온라인 폐쇄몰 · 복지몰 입점 협의"],
  ["문의 채널", `전화 ${CONTACT_PHONE} (${CONTACT_PHONE_NAME}) · Instagram DM (@verny.official) · 메일 (${CONTACT_EMAIL})`],
];

export default function Partnership() {
  return (
    <section id="partnership" className="section" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}>
      <div className="grid-2" style={{ gap: "clamp(36px,6vw,100px)", alignItems: "center", maxWidth: 1120, margin: "0 auto" }}>
        <Reveal>
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
            <Image
              src="/lib/studio/giftset-brown-real.webp"
              alt="VERNY 기프트 세트 — 다크네이비 · 브라운 · 블랙 3족"
              fill
              sizes="(max-width: 900px) 90vw, 48vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <span className="eyebrow">Corporate Gift &amp; Partnership</span>
            <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 500, color: "var(--navy)", lineHeight: 1.35, margin: "12px 0 20px" }}>
              매일 신는 기분 좋음,
              <br />
              가장 품격 있는 선물로.
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ink-soft)", margin: "0 0 28px" }}>
              VERNY는 국내 생산 프리미엄 비즈니스 양말 브랜드로, 기업 임직원 선물, VIP 답례품,
              오프라인 편집샵 및 복지몰·폐쇄몰 입점을 함께합니다. 블랙·다크네이비·차콜·브라운 4종
              컬러와 고급 매트 네이비 기프트 박스, 전용 쇼핑백 패키지로 구성됩니다.
            </p>

            <dl style={{ borderTop: "1px solid var(--line)", margin: "0 0 30px" }}>
              {POINTS.map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 18, padding: "14px 0", borderBottom: "1px solid var(--line)", flexWrap: "wrap" }}>
                  <dt style={{ minWidth: 86, fontSize: 11, letterSpacing: "0.14em", color: "var(--gold)", paddingTop: 2 }}>{k}</dt>
                  <dd style={{ flex: 1, minWidth: 200, margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "var(--ink)" }}>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="cta-row" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={INSTAGRAM_DM_URL} {...EXT} className="btn btn-gold">Instagram DM 문의</a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">이메일 문의</a>
              <a href={`tel:${CONTACT_PHONE}`} className="btn btn-ghost">전화 문의</a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 오프라인 입점 사례 — 상호는 일부 가림 */}
      <Reveal>
        <div style={{ maxWidth: 1120, margin: "clamp(56px,7vw,96px) auto 0" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <span className="eyebrow">Stockists</span>
            <h3 className="serif" style={{ fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 500, color: "var(--navy)", marginTop: 8 }}>
              오프라인에서 만나는 VERNY
            </h3>
          </div>
          <figure style={{ margin: 0 }}>
            <div style={{ position: "relative", aspectRatio: "1600/1232", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
              <Image
                src="/lib/studio/stockist-bucheon.webp"
                alt="맞춤정장 매장 진열대 — VERNY 단품 4색과 기프트 세트"
                fill
                sizes="(max-width: 1200px) 92vw, 1120px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, paddingTop: 14, fontSize: 13, color: "var(--ink-soft)" }}>
              <span><b style={{ color: "var(--navy)", fontWeight: 600 }}>부천</b> · 맞춤정장 「포*가먼트」 부천점</span>
              <span style={{ letterSpacing: "0.04em" }}>단품 4색 · 기프트 세트 · 전용 쇼핑백 진열</span>
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
