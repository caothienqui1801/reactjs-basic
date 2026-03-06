import Link from "next/link";
import Image from "next/image";
import { MapPin, Store, Tag } from "lucide-react";
import type { DirectoryPost } from "../types";
import { formatVnd } from "../utils/filters";
import styles from "../styles/listing-card.module.scss";

type Props = {
  post: DirectoryPost;
};

export function ListingCard({ post }: Props) {
  return (
    <article className={styles.card}>
      <Image className={styles.image} src={post.cover} alt={post.title} width={900} height={560} />
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.chip}>{post.categoryName}</span>
          <span className={styles.chip}>{post.locationName}</span>
          {post.featured ? <span className={styles.chip}>Nổi bật</span> : null}
        </div>
        <h3 className={styles.title}>
          <Link href={`/bai-dang/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className={styles.summary}>{post.summary}</p>
        <div className={styles.foot}>
          <span className={styles.infoLine}>
            <Store size={14} />
            <Link href={`/doanh-nghiep/${post.businessSlug}`}>{post.businessName}</Link>
          </span>
          <span className={styles.infoLine}>
            <MapPin size={14} />
            {post.locationName}
          </span>
          <strong className={styles.price}>
            <Tag size={14} />
            {formatVnd(post.price)}
          </strong>
        </div>
      </div>
    </article>
  );
}
