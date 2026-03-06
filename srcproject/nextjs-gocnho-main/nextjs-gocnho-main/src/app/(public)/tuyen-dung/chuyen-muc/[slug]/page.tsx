import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecruitmentCategoryView } from "@/modules/directory/components/recruitment-category";
import {
  getJobCategoryBySlug,
  getJobsByCategory,
} from "@/modules/directory/data/job-directory";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getJobCategoryBySlug(slug);
  if (!category) {
    return {
      title: "Không tìm thấy danh mục tuyển dụng - Gốc Nhỏ",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${category.name} - Tuyển dụng Gốc Nhỏ`,
    description: category.description,
    alternates: { canonical: `/tuyen-dung/chuyen-muc/${category.slug}` },
  };
}

export default async function RecruitmentCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getJobCategoryBySlug(slug);
  if (!category) notFound();

  const jobs = getJobsByCategory(slug);
  return <RecruitmentCategoryView category={category} jobs={jobs} />;
}
