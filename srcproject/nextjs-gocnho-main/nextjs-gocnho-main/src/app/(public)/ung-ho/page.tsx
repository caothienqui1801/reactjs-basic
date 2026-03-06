import type { Metadata } from "next";
import { SupportPage } from "@/modules/directory/components/support-page";

export const metadata: Metadata = {
  title: "Ủng hộ nhà phát triển - Gốc Nhỏ",
  description:
    "Tri ân các doanh nghiệp đồng hành cùng Gốc Nhỏ để duy trì và phát triển hạ tầng server.",
  alternates: { canonical: "/ung-ho" },
};

export default function SupportRoutePage() {
  return <SupportPage />;
}
