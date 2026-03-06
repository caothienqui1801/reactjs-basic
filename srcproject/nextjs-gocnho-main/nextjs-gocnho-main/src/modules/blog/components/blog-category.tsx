import Image from "next/image";
import Link from "next/link";
import type { BlogCategory, BlogPost } from "../data/mock-blog";
import styles from "../styles/blog-category.module.scss";

type Props = {
  category: BlogCategory;
  posts: BlogPost[];
};

export function BlogCategoryView({ category, posts }: Props) {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p>Chuyên mục blog</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </header>

      <div className={styles.grid}>
        {posts.map((post) => (
          <article key={post.id} className={styles.card}>
            <Image
              className={styles.cardMedia}
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={800}
              sizes="(min-width: 1100px) 30vw, (min-width: 768px) 48vw, 100vw"
              unoptimized
            />
            <div className={styles.body}>
              <span>
                {post.author} • {post.readingMinutes} phút đọc
              </span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`}>Đọc bài</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
