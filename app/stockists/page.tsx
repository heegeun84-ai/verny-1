import type { Metadata } from "next";
import Shell from "@/components/Shell";
import Stockists from "@/components/Stockists";

export const metadata: Metadata = {
  title: "Stockists — VERNY",
  description: "VERNY를 직접 보고 고를 수 있는 오프라인 입점 매장 — 지도와 매장별 진열 사진.",
};

export default function StockistsPage() {
  return (
    <Shell>
      <Stockists />
    </Shell>
  );
}
