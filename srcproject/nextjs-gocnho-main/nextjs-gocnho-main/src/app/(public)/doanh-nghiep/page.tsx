import type { Metadata } from "next";
import { BusinessHome } from "@/modules/directory/components/business-home";

export const metadata: Metadata = {
  title: "Danh bạ doanh nghiệp - Gốc Nhỏ",
  description:
    "Khám phá hộ kinh doanh, shop nhỏ và doanh nghiệp dịch vụ tại Trà Vinh.",
  alternates: { canonical: "/doanh-nghiep" },
};

export default function BusinessHomePage() {
  return <BusinessHome />;
}
