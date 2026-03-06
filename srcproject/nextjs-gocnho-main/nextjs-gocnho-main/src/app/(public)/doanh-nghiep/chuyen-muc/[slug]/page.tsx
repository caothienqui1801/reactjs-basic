import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BusinessCategoryView } from "@/modules/directory/components/business-category";
import {
  getBusinessCategoryBySlug,
  getBusinessesByCategory,
} from "@/modules/directory/data/business-directory";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getBusinessCategoryBySlug(slug);
  if (!category) {
    return {
      title: "Không tìm thấy chuyên mục doanh nghiệp - Gốc Nhỏ",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${category.name} - Danh bạ doanh nghiệp Gốc Nhỏ`,
    description: category.description,
    alternates: { canonical: `/doanh-nghiep/chuyen-muc/${category.slug}` },
  };
}

export default async function BusinessCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getBusinessCategoryBySlug(slug);
  if (!category) notFound();

  const list = getBusinessesByCategory(slug);
  return <BusinessCategoryView category={category} businesses={list} />;
}
