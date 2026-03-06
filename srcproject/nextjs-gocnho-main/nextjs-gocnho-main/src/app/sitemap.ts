import type { MetadataRoute } from "next";
import { businesses, categories, locations, posts } from "@/modules/directory/data/mock-data";
import { blogCategories, blogPosts } from "@/modules/blog/data/mock-blog";
import { businessDirectoryCategories } from "@/modules/directory/data/business-directory";
import { jobCategories, jobPosts } from "@/modules/directory/data/job-directory";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://travinh.local";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/search`, lastModified: now },
    { url: `${baseUrl}/blog`, lastModified: now },
    { url: `${baseUrl}/doanh-nghiep`, lastModified: now },
    { url: `${baseUrl}/tuyen-dung`, lastModified: now },
    { url: `${baseUrl}/ung-ho`, lastModified: now },
    ...categories.map((item) => ({
      url: `${baseUrl}/danh-muc/${item.slug}`,
      lastModified: now,
    })),
    ...locations.map((item) => ({
      url: `${baseUrl}/khu-vuc/${item.slug}`,
      lastModified: now,
    })),
    ...posts
      .filter((item) => item.status === "approved")
      .map((item) => ({
        url: `${baseUrl}/bai-dang/${item.slug}`,
        lastModified: now,
      })),
    ...businesses.map((item) => ({
      url: `${baseUrl}/doanh-nghiep/${item.slug}`,
      lastModified: now,
    })),
    ...businessDirectoryCategories.map((item) => ({
      url: `${baseUrl}/doanh-nghiep/chuyen-muc/${item.slug}`,
      lastModified: now,
    })),
    ...blogCategories.map((item) => ({
      url: `${baseUrl}/blog/chuyen-muc/${item.slug}`,
      lastModified: now,
    })),
    ...blogPosts.map((item) => ({
      url: `${baseUrl}/blog/${item.slug}`,
      lastModified: new Date(item.publishedAt),
    })),
    ...jobCategories.map((item) => ({
      url: `${baseUrl}/tuyen-dung/chuyen-muc/${item.slug}`,
      lastModified: now,
    })),
    ...jobPosts.map((item) => ({
      url: `${baseUrl}/tuyen-dung/${item.slug}`,
      lastModified: new Date(item.postedAt),
    })),
  ];
}
