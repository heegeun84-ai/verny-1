import Shell from "@/components/Shell";
import StoryHero from "@/components/StoryHero";
import WhyVerny from "@/components/WhyVerny";
import TheCraft from "@/components/TheCraft";
import Showcase from "@/components/Showcase";
import Story from "@/components/Story";
import Detail from "@/components/Detail";
import Lookbook from "@/components/Lookbook";
import InstaFeed from "@/components/InstaFeed";
import Partnership from "@/components/Partnership";
import Contact from "@/components/Contact";

// 홈 — "스토리 퍼스트" 리뉴얼 시안(2026-12-21, 브랜치 feat/story-first-renewal).
// Hero(창업자 스토리) → WHY VERNY(공감·비교) → THE CRAFT(27cm·6cm·MADE IN KOREA) → THE COLLECTION & GIFT SET
export default function Home() {
  return (
    <Shell>
      {/* 홈 히어로 이미지 = LCP 요소 (실제 VERNY 차콜 9×2 립 실사). 고우선 프리로드로 첫 페인트 앞당김 */}
      <link rel="preload" as="image" href="/lib/socks/u-charcoal-detail.webp" fetchPriority="high" />
      <StoryHero />
      <WhyVerny />
      <TheCraft />
      <Showcase />
      <Story />
      <Detail />
      <Lookbook />
      <InstaFeed />
      <Partnership />
      <Contact />
    </Shell>
  );
}
