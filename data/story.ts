// 스토리 퍼스트 리뉴얼 — 2차 수정(2026-12-21): 가독성·탈(脫)AI·9×2 립 실사 반영.
// Hero · WHY VERNY · THE CRAFT 섹션이 같은 숫자와 문장을 공유한다.
// 문장 속 **...** 는 <Rich /> 컴포넌트가 볼드 + 웜골드 하이라이트(<mark class="hl">)로 렌더한다.
// 근거: 27cm(여러 번 샘플을 뽑아 찾아낸 최적의 길이) · 6cm(와이드 밴드) · MADE IN KOREA(국내 직접 생산).
// 사진: 모두 실제 VERNY 제품을 자연광에서 촬영한 실사(2026-12-10 드라이브 '자연광_4컬러_신컷'·'디테일확대_4컬러').
// 원단·사이즈는 data/lookbook.ts 의 SPEC, 기존 사이트 문구와 동일한 값만 사용한다.

export const FOUNDER_STORY = {
  label: "창업자 이야기",
  headline: ["다리를 꼬았을 때", "맨살이 보이는 게", "너무 싫었습니다."],
  /** 첫 줄 두 번째 문장에서 강조할 단어 */
  highlight: "맨살",
  lead: "**15년 넘게 매일 구두**를 신고 비즈니스 현장을 뛰어다녔습니다. 바쁘게 다니다 보면 양말이 흘러내리고, 다리를 꼬면 **맨살과 다리털**이 보이는 게 너무 싫었습니다. 마음에 드는 양말이 없어서, **결국 직접 만들었습니다**.",
  /** 실제 제품 실사 — 차콜 9×2 립·6cm 와이드 밴드 확대 컷 (AI 생성 이미지 아님) */
  heroImage: "/lib/socks/u-charcoal-detail.webp",
  heroImageAlt:
    "VERNY 차콜 장목 양말의 실제 확대 사진 — 굵은 골과 좁은 골이 반복되는 9×2 립 조직과 6cm 와이드 밴드",
  note: "굵은 골 9, 좁은 골 2 — VERNY의 9×2 립",
  noteSub: "27cm 장목 · 6cm 와이드 밴드 · 자연광 촬영",
} as const;

export interface CoreSpec {
  key: string;
  /** 크게 보이는 숫자 또는 문구 (Hero 스펙 줄 · The Craft 공용) */
  figure: string;
  /** figure 뒤에 붙는 작은 단위 */
  unit?: string;
  /** Hero 스펙 줄 아래 한 줄 설명 */
  badgeLabel: string;
  title: string;
  /** **...** 강조 표시 포함 */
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
    title: "여러 번 샘플을 뽑아 찾아낸 최적의 길이",
    body: "시중 양말은 대개 23~25cm. 앉아서 다리를 꼬면 바지 밑단과 양말 사이가 벌어져 맨살이 드러납니다. 짧지도, 넘칠 만큼 길지도 않게 — 여러 번 샘플을 뽑아 종아리까지 안정적으로 덮는 **27cm**에 도달했습니다.",
    meta: "장목 드레스 삭스 · FREE 250–280mm",
    image: "/lib/socks/u-black.webp",
    imageAlt: "VERNY 블랙 27cm 장목 양말 실제 제품 사진",
    objectPosition: "50% 45%",
  },
  {
    key: "band",
    figure: "6",
    unit: "cm",
    badgeLabel: "와이드 밴드",
    title: "너무 조이지도, 흘러내리지도 않게 잡는 와이드 밴드",
    body: "밴드가 좁으면 하루 종일 조이고, 헐거우면 금세 흘러내립니다. **6cm 와이드 밴드**에 **9×2 립** 조직과 라이크라 3%를 더해, 아침에 신고 저녁에 벗을 때까지 제자리에 둡니다.",
    meta: "9×2 립 조직 · 라이크라 3%",
    image: "/lib/socks/u-brown-detail.webp",
    imageAlt: "VERNY 브라운 양말의 6cm 와이드 밴드와 9×2 립 조직 확대 실사",
    objectPosition: "50% 35%",
  },
  {
    key: "origin",
    figure: "MADE IN KOREA",
    badgeLabel: "국내 직접 생산",
    title: "디테일한 요구로 국내에서 직접 생산",
    body: "원하는 스펙과 조직을 그대로 다시 짜 달라고 요구할 수 있는 곳은 국내 생산이었습니다. 면 80 · 폴리에스터 14 · 라이크라 3 · 나일론 3. 타협하지 않으려는 디테일을 **국내에서 직접** 완성합니다.",
    meta: "MADE IN KOREA · 4 COLORS · 3 PAIRS",
    image: "/lib/socks/u-charcoal2.webp",
    imageAlt: "VERNY 차콜 장목 양말 실제 제품 사진 — 9×2 립과 6cm 와이드 밴드",
    objectPosition: "50% 45%",
  },
];
