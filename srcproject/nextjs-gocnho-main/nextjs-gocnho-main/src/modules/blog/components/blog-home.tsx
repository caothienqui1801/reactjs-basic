"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { blogCategories, blogPosts } from "../data/mock-blog";
import styles from "../styles/blog-home.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const featuredPosts = blogPosts.filter((post) => post.featured);
const heroPosts = featuredPosts.length ? featuredPosts : blogPosts.slice(0, 3);

export function BlogHome() {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.kicker}>Góc nội dung</p>
        <h1>Blog Gốc Nhỏ</h1>
        <p>
          Tổng hợp bài viết chuẩn SEO theo từng chủ đề để người dùng dễ khám phá
          và doanh nghiệp có thêm kiến thức tăng trưởng.
        </p>
      </header>

      <section className={styles.hero}>
        {heroPosts.length ? (
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            watchOverflow
            loop={heroPosts.length > 1}
            autoplay={
              heroPosts.length > 1
                ? { delay: 3500, disableOnInteraction: false }
                : false
            }
            navigation={heroPosts.length > 1}
            pagination={{ clickable: true }}
          >
            {heroPosts.map((post, index) => (
              <SwiperSlide key={post.id}>
                <article className={styles.heroCard}>
                  <div className={styles.heroMediaWrap}>
                    {" "}
                    <Image
                      className={styles.heroMedia}
                      src={post.coverImage}
                      alt={post.title}
                      width={1400}
                      height={900}
                      sizes="(min-width: 900px) 55vw, 100vw"
                      priority={index === 0}
                      unoptimized
                    />
                  </div>
                  <div className={styles.heroBody}>
                    <span>{post.readingMinutes} phút đọc</span>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`}>Đọc bài viết</Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className={styles.empty}>Chưa có bài viết nổi bật.</p>
        )}
      </section>

      <section className={styles.categorySection}>
        {blogCategories.map((category) => {
          const items = blogPosts.filter(
            (post) => post.categorySlug === category.slug,
          );
          if (!items.length) return null;

          return (
            <div className={styles.categoryGroup} key={category.slug}>
              <div className={styles.categoryHead}>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <Link href={`/blog/chuyen-muc/${category.slug}`}>
                  Xem tất cả
                </Link>
              </div>

              {items.length > 1 ? (
                <Swiper
                  modules={[Navigation]}
                  spaceBetween={14}
                  watchOverflow
                  navigation
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                  }}
                >
                  {items.map((post) => (
                    <SwiperSlide key={post.id}>
                      <article className={styles.blogCard}>
                        <div className={styles.heroMediaWrap}>
                          <Image
                            className={styles.cardMedia}
                            src={post.coverImage}
                            alt={post.title}
                            width={1200}
                            height={800}
                            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 88vw"
                            unoptimized
                          />{" "}
                        </div>
                        <div className={styles.blogBody}>
                          <span>
                            {post.author} • {post.readingMinutes} phút
                          </span>
                          <h4>{post.title}</h4>
                          <p>{post.excerpt}</p>
                          <Link href={`/blog/${post.slug}`}>Đọc chi tiết</Link>
                        </div>
                      </article>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                items.map((post) => (
                  <article className={styles.blogCard} key={post.id}>
                    <Image
                      className={styles.cardMedia}
                      src={post.coverImage}
                      alt={post.title}
                      width={1200}
                      height={800}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 88vw"
                      unoptimized
                    />
                    <div className={styles.blogBody}>
                      <span>
                        {post.author} • {post.readingMinutes} phút
                      </span>
                      <h4>{post.title}</h4>
                      <p>{post.excerpt}</p>
                      <Link href={`/blog/${post.slug}`}>Đọc chi tiết</Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          );
        })}
      </section>
    </section>
  );
}
