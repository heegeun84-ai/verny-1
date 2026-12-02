import Image from "next/image";
import Reveal from "./Reveal";
import { INSTAGRAM_DM_URL, CONTACT_EMAIL, EXT } from "@/data/social";

// B2B · 입점 & 답례품 안내 — Contact 섹션 바로 위. 연락처는 data/social.ts 단일 소스.
const POINTS: [string, string][] = [
  ["패키지 구성", "고급 선물박스 + 전용 쇼핑백 + 맞춤 인사 카드 지원"],
  ["입점 · 제휴", "오프라인 매장 시딩 / 온라인 폐쇄몰 · 복지몰 입점 협의"],
  ["문의 채널", `Instagram DM (@verny.official) · 메일 (${CONTACT_EMAIL})`],
];

export default function Partnership() {
  return (
    <section id="partnership" className="section" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}>
      <div className="grid-2" style={{ gap: "clamp(36px,6vw,100px)", alignItems: "center", maxWidth: 1120, margin: "0 auto" }}>
        <Reveal>
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", borderRadius: 2, border: "1px solid var(--line)" }}>
            <Image
              src="/lib/studio/giftset-brown-real.webp"
              alt="VERNY 기프트 세트 — 딥네이비 · 브라운 · 블랙 3족"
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
              오프라인 편집샵 및 복지몰·폐쇄몰 입점을 함께합니다. 블랙·딥네이비·차콜·브라운 4종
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
