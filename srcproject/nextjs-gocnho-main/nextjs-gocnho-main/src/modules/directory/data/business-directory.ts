import { businesses, posts } from "./mock-data";

export type BusinessDirectoryCategory = {
  slug: string;
  name: string;
  description: string;
};

export const businessDirectoryCategories: BusinessDirectoryCategory[] = [
  {
    slug: "ho-kinh-doanh",
    name: "Hộ kinh doanh",
    description: "Các hộ kinh doanh địa phương phục vụ nhanh, linh hoạt.",
  },
  {
    slug: "shop-nho",
    name: "Shop nhỏ",
    description: "Cửa hàng sản phẩm tiêu dùng, điện máy và mua sắm thường ngày.",
  },
  {
    slug: "doanh-nghiep-dich-vu",
    name: "Doanh nghiệp dịch vụ",
    description: "Đơn vị cung cấp dịch vụ chuyên nghiệp theo nhu cầu thực tế.",
  },
  {
    slug: "doanh-nghiep-luu-tru",
    name: "Doanh nghiệp lưu trú",
    description: "Nhà nghỉ, homestay và chỗ ở ngắn hạn theo khu vực.",
  },
];

export function getBusinessesByCategory(slug: string) {
  return businesses.filter((item) => item.businessCategorySlug === slug);
}

export function getBusinessCategoryBySlug(slug: string) {
  return businessDirectoryCategories.find((item) => item.slug === slug);
}

export function getSupporterBusinesses() {
  return businesses.filter((item) => item.isSupporter);
}

export function getBusinessProducts(businessSlug: string) {
  return posts.filter(
    (item) =>
      item.businessSlug === businessSlug &&
      item.status === "approved" &&
      item.postType === "product",
  );
}

export function getBusinessServices(businessSlug: string) {
  return posts.filter(
    (item) =>
      item.businessSlug === businessSlug &&
      item.status === "approved" &&
      item.postType !== "product",
  );
}
