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
export const LOOKBOOK: LookItem[] = [
  { src: "/lib/foot/sb5-derby-navy.webp", alt: "스툴에 다리 꼬고 — 네이비", color: "navy" },
  { src: "/lib/lookbook/ss8-cafe-reading.webp", alt: "카페 테라스, 다리 꼬고 신문", color: "navy" },
  { src: "/lib/ig/new5.webp", alt: "라운지 암체어, 블랙", color: "black", ...SQ },
  { src: "/lib/foot/fd7-brown.webp", alt: "우드 체어, 스웨이드 로퍼 + 브라운", color: "brown" },
  { src: "/lib/ig/post12.webp", alt: "호텔 라운지 소파", color: "navy", ...SQ },
  { src: "/lib/lookbook/lk7.webp", alt: "벤치에 앉아, 네이비 블레이저", color: "navy" },
  { src: "/lib/ig/lb4-brown.webp", alt: "체스터필드 소파, 탠 구두 + 브라운", color: "brown", ...SQ },
  { src: "/lib/foot/fd3.webp", alt: "가죽 암체어, 탠 더비 + 차콜", color: "charcoal" },
  { src: "/lib/ig/post2.webp", alt: "골목 계단에 걸터앉아", color: "charcoal", ...SQ },
  { src: "/lib/ig/a4.webp", alt: "공원 벤치, 다리 꼬고", color: "black", ...SQ },
  { src: "/lib/foot/fd1.webp", alt: "마루에 앉아, 태슬로퍼 + 네이비", color: "navy" },
];

// Details — 컬러별 2구도 (Close: 립·발목 디테일 / Styled: 구두와 함께 본 전체). 룩북·인스타 피드와 사진이 겹치지 않게 유지.
export const DETAIL: { color: Sock; name: string; ko: string; hex: string; shots: [LookItem, LookItem] }[] = [
  { color: "navy", name: "Dark Navy", ko: "다크 네이비", hex: "#1f2a44", shots: [
    { src: "/lib/foot/sb4-brogue-navy.webp", alt: "다크 네이비 9×2 립, 탠 브로그 — 클로즈업", color: "navy" },
    { src: "/lib/foot/sd2-front-derby.webp", alt: "다크 네이비, 그레이 트라우저와 브라운 더비 — 정면", color: "navy" },
  ] },
  { color: "charcoal", name: "Charcoal", ko: "차콜", hex: "#2c2d30", shots: [
    { src: "/lib/foot/fd8.webp", alt: "차콜, 플란넬 트라우저와 브라운 브로그 — 측면", color: "charcoal" },
    { src: "/lib/foot/fd5.webp", alt: "차콜, 페니 로퍼 — 정면", color: "charcoal" },
  ] },
  { color: "black", name: "Black", ko: "블랙", hex: "#16171a", shots: [
    { src: "/lib/foot/fd2.webp", alt: "블랙, 홀컷 옥스포드 — 측면", color: "black" },
    { src: "/lib/foot/sb2-topdown-black.webp", alt: "블랙, 캡토 옥스포드 — 정면", color: "black" },
  ] },
  { color: "brown", name: "Brown", ko: "브라운", hex: "#5a3a24", shots: [
    { src: "/lib/foot/fd4-brown.webp", alt: "브라운 9×2 립, 탠 몽크스트랩 — 클로즈업", color: "brown" },
    { src: "/lib/foot/sd1-loafer-brown.webp", alt: "브라운, 그레이 플란넬과 스웨이드 로퍼 — 측면", color: "brown" },
  ] },
];

// Product cuts — cool shell-white, no label.
export const PRODUCT: Record<Sock | "trio", { src: string; alt: string }> = {
  trio: { src: "/lib/product/pt-trio-cool.webp", alt: "리브 정장 양말 3족 세트" },
  navy: { src: "/lib/product/pn-navy-cool.webp", alt: "다크 네이비 리브 정장 양말" },
  charcoal: { src: "/lib/product/pc-charcoal-cool.webp", alt: "차콜 리브 정장 양말" },
  black: { src: "/lib/product/pb-black-cool.webp", alt: "블랙 리브 정장 양말" },
  brown: { src: "/lib/socks/u-brown.webp", alt: "브라운 리브 정장 양말" },
};

// 기프트 세트 2종 — 쿨(블랙·차콜·네이비) / 웜(블랙·브라운·네이비). Story 섹션 캐러셀에서 쓴다.
export const STUDIO = {
  cool: { src: "/lib/studio/hero-cool.webp", alt: "VERNY 기프트 세트 쿨 — 블랙 · 차콜 · 네이비 3족, 박스와 쇼핑백" },
  warm: { src: "/lib/studio/hero-warm.webp", alt: "VERNY 기프트 세트 웜 — 블랙 · 브라운 · 네이비 3족, 박스와 쇼핑백" },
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
