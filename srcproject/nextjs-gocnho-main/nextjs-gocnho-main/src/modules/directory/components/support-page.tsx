import Image from "next/image";
import Link from "next/link";
import { businesses, posts } from "../data/mock-data";
import styles from "../styles/support-page.module.scss";

type SupportBusiness = {
  slug: string;
  name: string;
  description: string;
  banner: string;
  district: string;
  phone: string;
  supportPosts: number;
  supportScore: number;
};

function getTopSupportBusinesses(): SupportBusiness[] {
  const uniqueMap = new Map<string, SupportBusiness>();

  businesses
    .filter((item) => item.isSupporter)
    .forEach((item) => {
      const approved = posts.filter(
        (post) => post.businessSlug === item.slug && post.status === "approved",
      );

      const likes = approved.reduce((sum, post) => sum + (post.likes || 0), 0);

      if (!uniqueMap.has(item.slug)) {
        uniqueMap.set(item.slug, {
          slug: item.slug,
          name: item.name,
          description: item.description,
          banner: item.banner,
          district: item.district,
          phone: item.phone,
          supportPosts: approved.length,
          supportScore: likes,
        });
      }
    });

  return Array.from(uniqueMap.values())
    .sort((a, b) => b.supportScore - a.supportScore)
    .slice(0, 8);
}

const topSupporters = getTopSupportBusinesses();

export function SupportPage() {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.kicker}>Ủng hộ nhà phát triển 1</p>
        <h1>Tri ân doanh nghiệp đồng hành cùng Gốc Nhỏ</h1>
        <p>
          Chúng tôi chân thành cảm ơn quý doanh nghiệp đã ủng hộ chi phí vận
          hành và phát triển hệ thống. Sự đồng hành này giúp đội ngũ duy trì
          server ổn định, nâng cấp tính năng và phục vụ cộng đồng tốt hơn mỗi
          ngày.
        </p>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Top doanh nghiệp ủng hộ chi phí server</h2>
          <span>{topSupporters.length} đơn vị đồng hành</span>
        </div>

        <div className={styles.grid}>
          {topSupporters &&
            topSupporters.length > 0 &&
            topSupporters.map((item, index) => (
              <article key={`${item.slug}-${index}`} className={styles.card}>
                <Image
                  className={styles.media}
                  src={item.banner}
                  alt={item.name}
                  width={1200}
                  height={700}
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 48vw, 100vw"
                  unoptimized
                />
                <div className={styles.body}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className={styles.meta}>
                    <span>Khu vực: {item.district}</span>
                    <span>Bài đăng đã duyệt: {item.supportPosts}</span>
                    <span>Mức độ quan tâm: {item.supportScore}</span>
                  </div>
                  <div className={styles.actions}>
                    <Link href={`/doanh-nghiep/${item.slug}`}>
                      Xem doanh nghiệp
                    </Link>
                    <a href={`tel:${item.phone}`}>Liên hệ</a>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>
    </section>
  );
}
