import type { DirectoryPost } from "../types";

export type SearchFilters = {
  keyword?: string;
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  includePending?: boolean;
};

export function filterPosts(posts: DirectoryPost[], filters: SearchFilters) {
  const keyword = (filters.keyword ?? "").trim().toLowerCase();

  return posts.filter((post) => {
    if (!filters.includePending && post.status !== "approved") return false;

    const textOk =
      !keyword ||
      [post.title, post.summary, post.categoryName, post.locationName, post.businessName]
        .join(" ")
        .toLowerCase()
        .includes(keyword);

    const categoryOk = !filters.category || post.categorySlug === filters.category;
    const locationOk = !filters.location || post.locationSlug === filters.location;
    const minOk = typeof filters.minPrice !== "number" || post.price >= filters.minPrice;
    const maxOk = typeof filters.maxPrice !== "number" || post.price <= filters.maxPrice;

    return textOk && categoryOk && locationOk && minOk && maxOk;
  });
}

export function formatVnd(price: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}
