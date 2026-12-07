// VERNY image library — generated lookbook / product / studio assets.
// Files live in public/lib/** (webp). All lookbook & foot shots are 4:5 (928x1152).
// Studio & product cuts are 4:5 as well. See agent-input/verny-lib for source PNGs.

export type Sock = "navy" | "charcoal" | "black" | "brown";

export interface LookItem {
  src: string;
  alt: string;
  color?: Sock;
  tall?: boolean; // hint for masonry emphasis
  w?: number; // 원본 크기 (기본 928×1152, ig 컷은 1024×1024)
  h?: number;
}

// Lookbook — "앉는 순간" 중심 큐레이션 (2026-12-07). 서 있는 전신 수트 컷은 제외하고,
// 다리를 꼬거나 앉아 양말이 드러나는 장면만 쓴다. 신규 실사형 컷이 나오면 앞쪽부터 교체.
const SQ = { w: 1024, h: 1024 };
const OK = { w: 555, h: 694 }; // 직군별 OK 컷(NG 대비 짝)
export const LOOKBOOK: LookItem[] = [
  { src: "/lib/ng/dealer-ok-45.webp", alt: "수입차 쇼룸 상담석, 다리 꼬고 — 블랙", color: "black", ...OK },
  { src: "/lib/foot/sb5-derby-navy.webp", alt: "스툴에 다리 꼬고 — 네이비", color: "navy" },
  { src: "/lib/lookbook/ss8-cafe-reading.webp", alt: "카페 테라스, 다리 꼬고 신문", color: "navy" },
  { src: "/lib/ng/executive-ok-45.webp", alt: "VIP 라운지, 임원 — 네이비", color: "navy", ...OK },
  { src: "/lib/ig/new5.webp", alt: "라운지 암체어, 블랙", color: "black", ...SQ },
  { src: "/lib/foot/fd7.webp", alt: "우드 체어, 스웨이드 로퍼 + 네이비", color: "navy" },
  { src: "/lib/ng/sales-ok-45.webp", alt: "고객 상담 중, 태블릿 — 네이비", color: "navy", ...OK },
  { src: "/lib/ig/post12.webp", alt: "호텔 라운지 소파", color: "navy", ...SQ },
  { src: "/lib/lookbook/lk7.webp", alt: "벤치에 앉아, 네이비 블레이저", color: "navy" },
  { src: "/lib/ng/lawyer-ok-45.webp", alt: "법무법인 서재, 가죽 체어", color: "navy", ...OK },
  { src: "/lib/ig/lb4.webp", alt: "체스터필드 소파, 탠 구두", color: "navy", ...SQ },
  { src: "/lib/foot/fd3.webp", alt: "가죽 암체어, 탠 더비 + 차콜", color: "charcoal" },
  { src: "/lib/ng/tax-ok-45.webp", alt: "회계 상담실, 다리 꼬고", color: "navy", ...OK },
  { src: "/lib/ig/post2.webp", alt: "골목 계단에 걸터앉아", color: "charcoal", ...SQ },
  { src: "/lib/ig/a4.webp", alt: "공원 벤치, 다리 꼬고", color: "black", ...SQ },
  { src: "/lib/ng/doctor-ok-45.webp", alt: "진료실, 가운 아래 장목", color: "navy", ...OK },
  { src: "/lib/foot/fd1.webp", alt: "마루에 앉아, 태슬로퍼 + 네이비", color: "navy" },
  { src: "/lib/foot/sd1-loafer-navy.webp", alt: "다리 꼰 측면, 로퍼 + 네이비", color: "navy" },
];

// Foot / shoe detail — various shoes and angles.
export const FOOT: LookItem[] = [
  { src: "/lib/foot/sb5-derby-navy.webp", alt: "더비 + 네이비 삭스, 스툴", color: "navy" },
  { src: "/lib/foot/fd7.webp", alt: "스웨이드 로퍼 + 네이비, 체어", color: "navy" },
  { src: "/lib/foot/fd3.webp", alt: "탠 더비 + 차콜, 3/4", color: "charcoal" },
  { src: "/lib/foot/fd1.webp", alt: "스웨이드 태슬로퍼 + 네이비", color: "navy" },
  { src: "/lib/foot/sd1-loafer-navy.webp", alt: "스웨이드 로퍼 + 네이비 삭스, 측면", color: "navy" },
  { src: "/lib/foot/sb4-brogue-navy.webp", alt: "브로그 + 네이비 삭스, 매크로", color: "navy" },
  { src: "/lib/foot/fd4.webp", alt: "몽크스트랩 + 네이비, 매크로", color: "navy" },
  { src: "/lib/foot/sb3-monk-charcoal.webp", alt: "더블몽크 + 차콜 삭스, 3/4", color: "charcoal" },
  { src: "/lib/foot/sd2-front-derby.webp", alt: "더비 + 네이비 삭스, 정면", color: "navy" },
  { src: "/lib/foot/fd5.webp", alt: "페니로퍼 + 차콜, 오버헤드", color: "charcoal" },
  { src: "/lib/foot/fd6.webp", alt: "더블몽크 + 블랙, 측면", color: "black" },
  { src: "/lib/foot/fd2.webp", alt: "홀컷 옥스포드 + 블랙", color: "black" },
  { src: "/lib/foot/sb2-topdown-black.webp", alt: "블랙 옥스포드 + 블랙 삭스, 오버헤드", color: "black" },
  { src: "/lib/foot/sd3-back-heel.webp", alt: "옥스포드 + 블랙 삭스, 뒷굽", color: "black" },
  { src: "/lib/foot/fd8.webp", alt: "브로그 + 차콜, 보행", color: "charcoal" },
  { src: "/lib/foot/sb6-motion-black.webp", alt: "더비 + 블랙 삭스, 보행", color: "black" },
];

// Product cuts — cool shell-white, no label.
export const PRODUCT: Record<Sock | "trio", { src: string; alt: string }> = {
  trio: { src: "/lib/product/pt-trio-cool.webp", alt: "리브 정장 양말 3족 세트" },
  navy: { src: "/lib/product/pn-navy-cool.webp", alt: "다크 네이비 리브 정장 양말" },
  charcoal: { src: "/lib/product/pc-charcoal-cool.webp", alt: "차콜 리브 정장 양말" },
  black: { src: "/lib/product/pb-black-cool.webp", alt: "블랙 리브 정장 양말" },
  brown: { src: "/lib/socks/u-brown.webp", alt: "브라운 리브 정장 양말" },
};

export const STUDIO = {
  cool: { src: "/lib/studio/hero-cool.webp", alt: "VERNY 기프트 세트 — 박스 · 봉투 · 행택" },
  warm: { src: "/lib/studio/hero-warm.webp", alt: "VERNY 기프트 세트 — 박스 · 봉투 · 행택" },
};

// Real product spec (from product-label.png).
export const SPEC = {
  name: "신사 정장 양말",
  size: "FREE (250–280mm)",
  blend: "면 80 · 폴리에스터 14 · 라이크라 3 · 나일론 3",
  origin: "MADE IN KOREA",
  maker: "㈜베러스 (BETTERUS)",
  colors: ["black", "navy", "charcoal", "brown"] as Sock[],
};
