import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { businesses, posts } from "@/modules/directory/data/mock-data";
import {
  getBusinessProducts,
  getBusinessServices,
} from "@/modules/directory/data/business-directory";
import { ListingPostGrid } from "@/modules/directory/components/listing-post-grid";
import styles from "@/modules/directory/styles/detail.module.scss";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);
  if (!business) return { title: "Không tìm thấy doanh nghiệp" };
  return {
    title: `${business.name} - Gốc Nhỏ`,
    description: business.description,
    alternates: { canonical: `/doanh-nghiep/${slug}` },
  };
}

export default async function BusinessDetailPage({ params }: Props) {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);
  if (!business) notFound();

  const businessPosts = posts.filter(
    (post) => post.businessSlug === slug && post.status === "approved",
  );
  const productPosts = getBusinessProducts(slug);
  const servicePosts = getBusinessServices(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.description,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.district,
      addressCountry: "VN",
    },
  };

  return (
    <div className={styles.wrap}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.card}>
        <h1 className={styles.title}>{business.name}</h1>
        <p className={styles.line}>{business.description}</p>
        <p className={styles.line}>Địa chỉ: {business.address}</p>
        <p className={styles.line}>Số điện thoại: {business.phone}</p>
        {business.contactOptions?.length ? (
          <div className={styles.actions}>
            {business.contactOptions.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        ) : (
          <div className={styles.actions}>
            <a href={`tel:${business.phone}`}>Liên hệ</a>
            <Link href="/search">Xem thêm doanh nghiệp</Link>
          </div>
        )}
      </section>
      <ListingPostGrid
        posts={productPosts}
        title="Sản phẩm đang kinh doanh"
      />

      <ListingPostGrid
        posts={servicePosts}
        title="Dịch vụ và bài đăng khác"
      />

      {!businessPosts.length ? (
        <section className={styles.card}>
          <p className={styles.line}>
            Doanh nghiệp chưa có sản phẩm hoặc dịch vụ công khai.
          </p>
        </section>
      ) : null}
    </div>
  );
}
