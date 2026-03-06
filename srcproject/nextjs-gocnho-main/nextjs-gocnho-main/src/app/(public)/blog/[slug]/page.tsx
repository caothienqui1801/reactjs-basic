import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetail } from "@/modules/blog/components/blog-detail";
import {
  getBlogCategoryBySlug,
  getBlogPostBySlug,
} from "@/modules/blog/data/mock-blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Không tìm thấy bài viết - Gốc Nhỏ",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${post.title} - Blog Gốc Nhỏ`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const category = getBlogCategoryBySlug(post.categorySlug);

  return <BlogDetail post={post} category={category} />;
}
