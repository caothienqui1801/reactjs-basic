import type { Metadata } from "next";
import { RecruitmentHome } from "@/modules/directory/components/recruitment-home";

export const metadata: Metadata = {
  title: "Tuyển dụng địa phương - Gốc Nhỏ",
  description:
    "Danh sách tuyển dụng mới từ hộ kinh doanh, shop nhỏ và doanh nghiệp dịch vụ tại Trà Vinh.",
  alternates: { canonical: "/tuyen-dung" },
};

export default function RecruitmentPage() {
  return <RecruitmentHome />;
}
