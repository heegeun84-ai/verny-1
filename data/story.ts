// 스토리 퍼스트 리뉴얼(2026-12-21 브랜치 feat/story-first-renewal) — 핵심 메시지 단일 소스.
// Hero · Why VERNY · The Craft 섹션이 같은 숫자와 문장을 공유한다.
// 근거: 27cm(여러 번 샘플을 뽑아 찾아낸 최적의 길이) · 6cm(와이드 밴드) · MADE IN KOREA(국내 직접 생산).
// 원단·사이즈는 data/lookbook.ts 의 SPEC, 기존 사이트 문구와 동일한 값만 사용한다.

export const FOUNDER_STORY = {
  eyebrow: "Founder's Story",
  headline: ["다리를 꼬았을 때", "맨살이 보이는 게", "너무 싫었습니다."],
  /** 첫 줄 두 번째 문장에서 강조할 단어 */
  highlight: "맨살",
  lead: "15년 넘게 매일 구두를 신고 비즈니스 현장을 뛰어다녔습니다. 바쁘게 다니다 보면 양말이 흘러내리고, 다리를 꼬면 맨살과 다리털이 보이는 게 너무 싫었습니다. 수많은 양말을 신어 봐도 마음에 드는 게 없어서, 결국 직접 만들었습니다.",
  heroImage: "/lib/foot/sb5-derby-navy.webp",
  heroImageAlt: "스툴에 앉아 다리를 꼰 자세 — 바지 밑단까지 올라온 네이비 장목 양말이 맨살을 덮고 있다",
  note: "다리를 꼬아도, 맨살이 보이지 않습니다.",
  noteSub: "VERNY 27cm · 9×2 RIB · 6cm WIDE BAND",
} as const;

export interface CoreSpec {
  key: string;
  /** 크게 보이는 숫자 또는 문구 (Hero 배지 · The Craft 카드 공용) */
  figure: string;
  /** figure 뒤에 붙는 작은 단위 */
  unit?: string;
  /** Hero 배지 아래 한 줄 설명 */
  badgeLabel: string;
  /** The Craft 카드 상단 영문 라벨 */
  label: string;
  title: string;
  body: string;
  meta: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CORE_SPECS: CoreSpec[] = [
  {
    key: "length",
    figure: "27",
    unit: "cm",
    badgeLabel: "최적의 길이",
    label: "Optimal Length",
    title: "여러 번 샘플을 뽑아 찾아낸 최적의 길이",
    body: "시중 양말은 대개 23~25cm. 앉아서 다리를 꼬면 바지 밑단과 양말 사이가 벌어져 맨살이 드러납니다. 짧지도, 넘칠 만큼 길지도 않게 — 여러 번 샘플을 뽑아 종아리까지 안정적으로 덮는 27cm에 도달했습니다.",
    meta: "장목 드레스 삭스 · FREE 250–280mm",
    image: "/lib/foot/sb5-derby-navy.webp",
    imageAlt: "다리를 꼰 자세에서도 바지 밑단까지 올라와 맨살이 보이지 않는 네이비 장목 양말",
    objectPosition: "50% 55%",
  },
  {
    key: "band",
    figure: "6",
    unit: "cm",
    badgeLabel: "와이드 밴드",
    label: "Wide Band",
    title: "너무 조이지도, 흘러내리지도 않게 잡는 와이드 밴드",
    body: "밴드가 좁으면 하루 종일 조이고, 헐거우면 금세 흘러내립니다. 6cm 와이드 밴드에 9×2 립 조직과 라이크라 3%를 더해, 아침에 신고 저녁에 벗을 때까지 제자리에 둡니다.",
    meta: "9×2 RIB · WIDE BAND DETAIL",
    image: "/lib/socks/u-navy-detail.webp",
    imageAlt: "6cm 와이드 밴드와 9×2 립 조직이 선명한 네이비 양말 확대 컷",
    objectPosition: "50% 8%",
  },
  {
    key: "origin",
    figure: "MADE IN KOREA",
    badgeLabel: "국내 직접 생산",
    label: "Made in Korea",
    title: "디테일한 요구로 국내에서 직접 생산",
    body: "원하는 스펙과 조직을 그대로 다시 짜 달라고 요구할 수 있는 곳은 국내 생산이었습니다. 면 80 · 폴리에스터 14 · 라이크라 3 · 나일론 3. 타협하지 않으려는 디테일을 국내에서 직접 완성합니다.",
    meta: "국내 생산 · 4 COLORS · 3 PAIRS",
    image: "/lib/socks/u-navy.webp",
    imageAlt: "국내에서 직접 생산한 VERNY 신사 정장 양말 한 켤레",
    objectPosition: "50% 45%",
  },
];
