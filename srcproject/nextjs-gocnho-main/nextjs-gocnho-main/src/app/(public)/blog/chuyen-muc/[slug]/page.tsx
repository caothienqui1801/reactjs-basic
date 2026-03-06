import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCategoryView } from "@/modules/blog/components/blog-category";
import {
  getBlogCategoryBySlug,
  getBlogsByCategory,
} from "@/modules/blog/data/mock-blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getBlogCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Không tìm thấy chuyên mục - Gốc Nhỏ",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${category.name} - Blog Gốc Nhỏ`,
    description: category.description,
    alternates: { canonical: `/blog/chuyen-muc/${category.slug}` },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getBlogCategoryBySlug(slug);

  if (!category) notFound();

  const posts = getBlogsByCategory(slug);
  return <BlogCategoryView category={category} posts={posts} />;
}
