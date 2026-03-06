import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, posts } from "@/modules/directory/data/mock-data";
import { ListingCard } from "@/modules/directory/components/listing-card";
import styles from "@/modules/directory/styles/detail.module.scss";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  return {
    title: `Khu vực ${location?.name ?? slug} - Gốc Nhỏ`,
    description: `Danh sách bài đăng theo khu vực ${location?.name ?? slug}.`,
    alternates: { canonical: `/khu-vuc/${slug}` },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  const byLocation = posts.filter((post) => post.locationSlug === slug && post.status === "approved");
  if (!byLocation.length) notFound();

  return (
    <div className={styles.wrap}>
      <section className={styles.card}>
        <h1 className={styles.title}>Khu vực: {location?.name ?? slug}</h1>
      </section>
      <section className={styles.grid}>
        {byLocation.map((post) => (
          <ListingCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
