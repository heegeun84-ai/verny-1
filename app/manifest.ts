import type { MetadataRoute } from "next";

// 홈 화면 추가(PWA) 설정 — 아이콘은 네이비 바탕 골드 VR 모노그램
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VERNY — Trust Begins at the Detail",
    short_name: "VERNY",
    description: "프리미엄 신사 정장 양말 VERNY",
    start_url: "/",
    display: "standalone",
    background_color: "#161f32",
    theme_color: "#161f32",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
