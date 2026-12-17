// 사이트 정식 주소 — canonical·OG·sitemap·robots 공통 기준.
// 같은 저장소가 여러 Vercel 프로젝트(verny.co.kr, *.vercel.app)로 배포되므로,
// 검색엔진에는 항상 정식 도메인만 알린다. 도메인이 바뀌면 NEXT_PUBLIC_SITE_URL로 덮어쓴다.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.verny.co.kr").replace(/\/$/, "");

export const PAGES = ["/", "/socks", "/story", "/details", "/lookbook", "/instagram", "/stockists"] as const;
