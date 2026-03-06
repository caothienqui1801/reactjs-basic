import type { Metadata } from "next";
import { SearchClient } from "@/modules/directory/components/search-client";

export const metadata: Metadata = {
  title: "Gốc Nhỏ - Tìm kiếm doanh nghiệp địa phương",
  description: "Gốc Nhỏ giúp bạn khám phá doanh nghiệp uy tín tại Trà Vinh.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <SearchClient />;
}
