import Reveal from "./Reveal";
import { INSTAGRAM_DM_URL, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_NAME, EXT } from "@/data/social";

// 입점·답례품·단체 문의 — 사이트의 유일한 문의 창구. 연락처는 data/social.ts 에서 관리.
export default function Contact() {
  return (
    <section id="contact" className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--line)", wordBreak: "keep-all" }}>
      <Reveal>
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <span className="eyebrow">Contact</span>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3.2vw,38px)", fontWeight: 500, color: "var(--navy)", margin: "8px 0 16px", letterSpacing: "0.04em" }}>
            입점 · 답례품 · 단체 문의
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--ink-soft)", margin: "0 0 32px" }}>
            매장 입점, 기업 선물·답례품, 단체 주문을 상담해 드립니다.
            <br />
            전화, 인스타그램 DM, 이메일로 편하게 연락 주세요.
          </p>
          <div className="cta-row" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={INSTAGRAM_DM_URL} {...EXT} className="btn btn-gold">Instagram DM 문의</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">이메일 문의</a>
            <a href={`tel:${CONTACT_PHONE}`} className="btn btn-ghost">전화 문의</a>
          </div>
          <p style={{ fontSize: 12, letterSpacing: "0.06em", color: "var(--ink-soft)", marginTop: 18 }}>
            입점 상담 {CONTACT_PHONE} ({CONTACT_PHONE_NAME}) · @verny.official · {CONTACT_EMAIL}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
