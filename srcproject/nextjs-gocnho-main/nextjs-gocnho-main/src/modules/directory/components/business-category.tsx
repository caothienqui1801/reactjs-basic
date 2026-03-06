import Image from "next/image";
import Link from "next/link";
import type { BusinessProfile } from "../types";
import type { BusinessDirectoryCategory } from "../data/business-directory";
import styles from "../styles/business-category.module.scss";

type Props = {
  category: BusinessDirectoryCategory;
  businesses: BusinessProfile[];
};

export function BusinessCategoryView({ category, businesses }: Props) {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p>Danh mục doanh nghiệp</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </header>

      <div className={styles.grid}>
        {businesses.map((item) => (
          <article className={styles.card} key={item.id}>
            <Image
              className={styles.media}
              src={item.banner}
              alt={item.name}
              width={1000}
              height={600}
              sizes="(min-width: 1100px) 30vw, (min-width: 768px) 48vw, 100vw"
              unoptimized
            />
            <div className={styles.body}>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <div className={styles.actions}>
                <Link href={`/doanh-nghiep/${item.slug}`}>Xem chi tiết</Link>
                {item.contactOptions?.[0] ? (
                  <a href={item.contactOptions[0].href}>
                    {item.contactOptions[0].label}
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
