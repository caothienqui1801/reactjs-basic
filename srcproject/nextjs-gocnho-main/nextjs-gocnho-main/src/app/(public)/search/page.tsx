import type { Metadata } from "next";
import { SearchClient } from "@/modules/directory/components/search-client";

export const metadata: Metadata = {
  title: "Tìm kiếm - Gốc Nhỏ",
  description: "Tìm theo từ khóa, danh mục, khu vực và khoảng giá.",
  alternates: { canonical: "/search" },
};

type Props = {
  searchParams?: Promise<{ keyword?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const params = searchParams ? await searchParams : undefined;
  const keyword = params?.keyword ?? "";
  return <SearchClient initialKeyword={keyword} />;
}
