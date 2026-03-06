import type { DirectoryPost } from "../types";
import { ListingCard } from "./listing-card";
import styles from "../styles/listing-post-grid.module.scss";

type Props = {
  posts: DirectoryPost[];
  title?: string;
  emptyText?: string;
};

export function ListingPostGrid({
  posts,
  title,
  emptyText = "Không tìm thấy kết quả phù hợp.",
}: Props) {
  if (!posts.length) {
    return <p className={styles.empty}>{emptyText}</p>;
  }

  return (
    <section className={styles.section}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}
      <div className={styles.grid}>
        {posts.map((post) => (
          <ListingCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
