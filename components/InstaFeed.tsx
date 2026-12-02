"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import { INSTAGRAM_URL, EXT } from "@/data/social";

// 착용 컷 갤러리 — 실제 계정 지표와 혼동되지 않도록 가상 계정·좋아요·댓글은 표시하지 않는다.
const PHOTOS: string[] = [
  "/lib/ig/post1.webp",
  "/lib/ig/lb2.webp",
  "/lib/ig/new2.webp",
  "/lib/ig/a2.webp",
  "/lib/ig/new4.webp",
  "/lib/ig/post2.webp",
  "/lib/ig/new1.webp",
  "/lib/ig/a3.webp",
  "/lib/ig/lb3.webp",
  "/lib/ig/lb1.webp",
  "/lib/ig/post4.webp",
  "/lib/ig/lb5.webp",
  "/lib/ig/a4.webp",
  "/lib/ig/new9.webp",
  "/lib/ig/a5.webp",
  "/lib/ig/lb4.webp",
  "/lib/ig/new5.webp",
  "/lib/ig/post5.webp",
  "/lib/ig/new7.webp",
  "/lib/ig/post8.webp",
  "/lib/ig/lb6.webp",
  "/lib/ig/a7.webp",
  "/lib/ig/lb7.webp",
  "/lib/ig/post11.webp",
  "/lib/ig/post12.webp",
];

export default function InstaFeed() {
  return (
    <section id="instagram" className="section" style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="eyebrow">As Worn</span>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3.2vw,38px)", fontWeight: 500, color: "var(--navy)", marginTop: 8, letterSpacing: "0.04em" }}>
            @verny.official
          </h2>
        </div>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(160px, 100%), 1fr))",
          gap: 12,
          maxWidth: 1040,
          margin: "0 auto",
        }}
      >
        {PHOTOS.slice(0, 24).map((src, i) => (
          <Reveal key={src} delay={(i % 3) * 0.06}>
            <div style={{ position: "relative", aspectRatio: "1/1", background: "var(--paper)", overflow: "hidden", borderRadius: 2 }}>
              <Image src={src} alt="VERNY 정장 양말 착용 컷" fill sizes="(max-width:900px) 50vw, 180px" style={{ objectFit: "cover" }} />
            </div>
          </Reveal>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 40 }}>
        <a href={INSTAGRAM_URL} {...EXT} className="btn btn-ghost" style={{ padding: "13px 30px" }}>Follow</a>
      </div>
    </section>
  );
}
