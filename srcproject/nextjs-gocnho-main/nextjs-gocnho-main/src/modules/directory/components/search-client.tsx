"use client";

import { useMemo, useState } from "react";
import { categories, locations, posts } from "../data/mock-data";
import { filterPosts } from "../utils/filters";
import { ListingPostGrid } from "./listing-post-grid";
import styles from "../styles/search.module.scss";

type Props = {
  initialKeyword?: string;
};

export function SearchClient({ initialKeyword = "" }: Props) {
  const keyword = initialKeyword.trim();
  const [postType, setPostType] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filtered = useMemo(() => {
    let result = filterPosts(posts, {
      keyword,
      category: category || undefined,
      location: location || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });

    if (postType) {
      result = result.filter((p) => p.postType === postType);
    }

    if (sortBy === "newest") {
      result = [...result].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    }

    if (sortBy === "popular") {
      result = [...result].sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }

    if (sortBy === "trending") {
      result = [...result].sort(
        (a, b) => (b.weeklyViews || 0) - (a.weeklyViews || 0),
      );
    }

    return result;
  }, [keyword, category, location, minPrice, maxPrice, postType, sortBy]);

  return (
    <>
      {keyword ? (
        <section className={styles.keywordBar}>
          <p>
            Kết quả cho từ khóa: <strong>{keyword}</strong>
          </p>
        </section>
      ) : null}

      <section className={styles.filters}>
        <div className={styles.row}>
          <select
            className={styles.input}
            value={postType}
            onChange={(e) => setPostType(e.target.value)}
          >
            <option value="">Loại bài đăng</option>
            <option value="service">Dịch vụ</option>
            <option value="product">Sản phẩm</option>
            <option value="room">Lưu trú</option>
            <option value="job">Tuyển dụng</option>
          </select>

          <select
            className={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Danh mục</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            className={styles.input}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Khu vực</option>
            {locations.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.row}>
          <input
            className={styles.input}
            placeholder="Giá từ"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Giá đến"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <select
            className={styles.input}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sắp xếp</option>
            <option value="newest">Mới nhất</option>
            <option value="popular">Quan tâm nhiều</option>
            <option value="trending">Đang tăng quan tâm</option>
          </select>
        </div>
      </section>

      <ListingPostGrid
        posts={filtered}
        emptyText="Không tìm thấy kết quả phù hợp."
      />
    </>
  );
}
