import type { Metadata } from "next";
import { BlogHome } from "@/modules/blog/components/blog-home";

export const metadata: Metadata = {
  title: "Blog Gốc Nhỏ - Kiến thức doanh nghiệp địa phương",
  description:
    "Khám phá bài viết SEO về mua bán, doanh nghiệp và đời sống địa phương từ Gốc Nhỏ.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogHome />;
}
