import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, posts } from "@/modules/directory/data/mock-data";
import { ListingCard } from "@/modules/directory/components/listing-card";
import styles from "@/modules/directory/styles/detail.module.scss";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  return {
    title: `Danh mục ${category?.name ?? slug} - Gốc Nhỏ`,
    description: `Danh sách bài đăng thuộc danh mục ${category?.name ?? slug} tại Trà Vinh.`,
    alternates: { canonical: `/danh-muc/${slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  const categoryPosts = posts.filter((post) => post.categorySlug === slug && post.status === "approved");
  if (!categoryPosts.length) notFound();

  return (
    <div className={styles.wrap}>
      <section className={styles.card}>
        <h1 className={styles.title}>Danh mục: {category?.name ?? slug}</h1>
      </section>
      <section className={styles.grid}>
        {categoryPosts.map((post) => (
          <ListingCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
