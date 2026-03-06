import Image from "next/image";
import Link from "next/link";
import type { BlogCategory, BlogPost } from "../data/mock-blog";
import styles from "../styles/blog-detail.module.scss";

type Props = {
  post: BlogPost;
  category?: BlogCategory;
};

export function BlogDetail({ post, category }: Props) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <p>
          <Link href="/blog">Blog</Link>
          {" / "}
          {category ? (
            <Link href={`/blog/chuyen-muc/${category.slug}`}>{category.name}</Link>
          ) : (
            "Chuyên mục"
          )}
        </p>
        <h1>{post.title}</h1>
        <div className={styles.meta}>
          <span>{post.author}</span>
          <span>{new Date(post.publishedAt).toLocaleDateString("vi-VN")}</span>
          <span>{post.readingMinutes} phút đọc</span>
        </div>
      </header>

      <Image
        className={styles.cover}
        src={post.coverImage}
        alt={post.title}
        width={1400}
        height={900}
        sizes="(min-width: 860px) 860px, 100vw"
        priority
        unoptimized
      />

      <div className={styles.content}>
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.tags}>
        {post.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>
    </article>
  );
}
