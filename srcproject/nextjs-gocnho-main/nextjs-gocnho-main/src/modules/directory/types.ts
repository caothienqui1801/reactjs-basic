export type Role = "guest" | "user" | "business";

export type PostType = "service" | "product" | "room" | "job";

export type PostStatus = "approved" | "pending" | "rejected";

export type DirectoryPost = {
  id: string;
  slug: string;
  title: string;
  summary: string;

  categorySlug: string;
  categoryName: string;

  locationSlug: string;
  locationName: string;
  district: string;

  businessSlug: string;
  businessName: string;

  postType: PostType;

  price: number;
  cover: string;

  featured: boolean;
  status: PostStatus;

  /* ===== NEW FIELDS ===== */

  createdAt: string; // ISO date string
  likes: number; // lượt yêu thích
  weeklyViews: number; // lượt xem 7 ngày gần nhất

  /* ===== OPTIONAL (mở rộng sau này) ===== */

  rating?: number; // điểm đánh giá trung bình (VD: 4.5)
  totalReviews?: number; // tổng số lượt đánh giá
};

export type BusinessProfile = {
  id: string;
  userId: string;
  slug: string;
  name: string;
  description: string;
  phone: string;
  address: string;
  district: string;
  banner: string;
  businessCategorySlug?: string;
  isSupporter?: boolean;
  contactOptions?: Array<{
    label: string;
    href: string;
  }>;
};

export type AdPackage = {
  id: string;
  name: string;
  days: number;
  price: number;
  featuredSlots: number;
  bannerSlots: number;
};
