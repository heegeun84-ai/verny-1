import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Tracker from "@/components/Tracker";
import SmoothScroll from "@/components/fx/SmoothScroll";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif-next",
  display: "swap",
});

import { SITE_URL } from "@/lib/site";
import { INSTAGRAM_URL, CONTACT_EMAIL } from "@/data/social";

// OG/canonical 절대경로는 정식 도메인 기준 (lib/site.ts)
const siteUrl = SITE_URL;

// 스토리 퍼스트 리뉴얼(2026-12-21) — "프리미엄" 대신 창업자 스토리와 3대 스펙(27cm·6cm·MADE IN KOREA)을 앞세운다.
const TITLE = "VERNY — 다리 꼬아도 맨살 보이지 않는 27cm 신사 양말";
const DESC =
  "15년 넘게 매일 구두를 신고 뛰어다닌 비즈니스맨이 직접 만든 양말 VERNY. 다리를 꼬아도 맨살이 보이지 않는 27cm 장목, 흘러내리지 않는 6cm 와이드 밴드, MADE IN KOREA. 블랙·다크네이비·차콜·브라운 4색, 3족 기프트 세트. ㈜베러스.";

export const viewport: Viewport = { themeColor: "#161f32" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "VERNY",
  appleWebApp: { capable: true, title: "VERNY", statusBarStyle: "default" },
  title: { default: TITLE, template: "%s — VERNY" },
  description: DESC,
  keywords: ["VERNY", "베르니", "베르니 양말", "신사 양말", "정장 양말", "비즈니스 양말", "양말 선물세트", "답례품", "기업 선물", "베러스", "BETTERUS"],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: "다리를 꼬았을 때 맨살이 보이는 게 싫어서 직접 만들었습니다. 27cm · 6cm 와이드 밴드 · MADE IN KOREA.",
    type: "website",
    siteName: "VERNY",
    locale: "ko_KR",
    url: "/",
    images: [{ url: "/hero-ad.jpg", width: 1280, height: 720, alt: "VERNY 프리미엄 신사 정장 양말" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "다리를 꼬았을 때 맨살이 보이는 게 싫어서 직접 만들었습니다. 27cm · 6cm 와이드 밴드 · MADE IN KOREA.",
    images: ["/hero-ad.jpg"],
  },
};

// 검색엔진용 구조화 데이터 — 브랜드(조직)와 대표 상품
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "VERNY",
      alternateName: ["베르니", "㈜베러스", "BETTERUS"],
      url: SITE_URL,
      logo: `${SITE_URL}/brand/monogram-mark.png`,
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL],
      address: { "@type": "PostalAddress", addressCountry: "KR", addressLocality: "서울 금천구", streetAddress: "가산디지털2로 98, 2층 1107호" },
    },
    {
      "@type": "Product",
      name: "VERNY 신사 정장 양말",
      brand: { "@id": `${SITE_URL}/#org` },
      image: `${SITE_URL}/lib/studio/giftset-brown-real.webp`,
      description: "면 80·폴리에스터 14·라이크라 3·나일론 3, FREE 250–280mm, Made in Korea. 블랙·다크네이비·차콜·브라운 4색, 3족 기프트 세트.",
      color: ["Black", "Dark Navy", "Charcoal", "Brown"],
      countryOfOrigin: "KR",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={serif.variable}>
      <body>
        {/* Pretendard variable + 동적 서브셋 — 렌더 페이지에 쓰인 글자만 다운로드 (React 19가 <head>로 호이스트) */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          precedence="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll />
        {children}
        <Tracker />
      </body>
    </html>
  );
}
