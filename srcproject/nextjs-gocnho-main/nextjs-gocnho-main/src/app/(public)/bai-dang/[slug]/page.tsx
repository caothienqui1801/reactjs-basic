import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/modules/directory/data/mock-data";
import { formatVnd } from "@/modules/directory/utils/filters";
import { PostActions } from "@/modules/directory/components/post-actions";
import styles from "@/modules/directory/styles/detail.module.scss";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug && item.status === "approved");
  if (!post) return { title: "Không tìm thấy bài đăng" };
  return {
    title: `${post.title} - Gốc Nhỏ`,
    description: post.summary,
    alternates: { canonical: `/bai-dang/${slug}` },
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug && item.status === "approved");
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: post.title,
    description: post.summary,
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: String(post.price),
    },
  };

  return (
    <div className={styles.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.card}>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.line}>{post.summary}</p>
        <p className={styles.line}>Loại: {post.postType}</p>
        <p className={styles.line}>Giá: {formatVnd(post.price)}</p>
        <p className={styles.line}>Doanh nghiệp: {post.businessName}</p>
        <div style={{ marginTop: 12 }}>
          <PostActions slug={post.slug} />
        </div>
      </article>
    </div>
  );
}
