import { businesses } from "./mock-data";

export type JobCategory = {
  slug: string;
  name: string;
  description: string;
};

export type JobPost = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  requirements: string[];
  benefits: string[];
  location: string;
  salary: string;
  employmentType: string;
  experience: string;
  businessSlug: string;
  categorySlug: string;
  cover: string;
  sponsored?: boolean;
  postedAt: string;
  contactOptions: Array<{ label: string; href: string }>;
};

export const jobCategories: JobCategory[] = [
  {
    slug: "ho-kinh-doanh",
    name: "Hộ kinh doanh",
    description: "Cơ hội việc làm linh hoạt tại các hộ kinh doanh địa phương.",
  },
  {
    slug: "shop-nho",
    name: "Shop nhỏ",
    description: "Tuyển dụng bán hàng, vận hành và chăm sóc khách hàng tại shop nhỏ.",
  },
  {
    slug: "doanh-nghiep-dich-vu",
    name: "Doanh nghiệp dịch vụ",
    description: "Vị trí chuyên môn dịch vụ, tư vấn và điều phối vận hành.",
  },
];

export const jobPosts: JobPost[] = [
  {
    id: "j1",
    slug: "phu-bep-toi-quan-ba-tu",
    title: "Phụ bếp ca tối - Quán Bà Tư",
    summary:
      "Hỗ trợ sơ chế, lên món và giữ vệ sinh khu bếp. Ưu tiên ứng viên làm được cuối tuần.",
    requirements: [
      "Sức khỏe tốt, chịu được môi trường bếp",
      "Có thể làm ca 17:00 - 22:00",
      "Ưu tiên có kinh nghiệm phụ bếp",
    ],
    benefits: ["Lương theo ca + thưởng doanh số", "Bao ăn ca", "Thưởng lễ tết"],
    location: "Thành phố Trà Vinh",
    salary: "5 - 7 triệu/tháng",
    employmentType: "Toàn thời gian",
    experience: "Từ 6 tháng",
    businessSlug: "quan-ba-tu-dac-san-tra-vinh",
    categorySlug: "ho-kinh-doanh",
    cover:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80&auto=format&fit=crop",
    sponsored: true,
    postedAt: "2026-03-01",
    contactOptions: [
      { label: "Liên hệ", href: "tel:0901000200" },
      { label: "Nhắn Zalo", href: "https://zalo.me/0901000200" },
    ],
  },
  {
    id: "j2",
    slug: "nhan-vien-ban-hang-dien-may-ngoc-minh",
    title: "Nhân viên bán hàng - Điện Máy Ngọc Minh",
    summary:
      "Tư vấn sản phẩm điện tử gia dụng tại cửa hàng, theo dõi đơn và chăm sóc khách mua lại.",
    requirements: [
      "Kỹ năng giao tiếp tốt",
      "Biết dùng máy tính cơ bản",
      "Có thể làm theo ca",
    ],
    benefits: ["Lương cứng + hoa hồng", "Đào tạo sản phẩm", "Môi trường ổn định"],
    location: "Thành phố Trà Vinh",
    salary: "7 - 10 triệu/tháng",
    employmentType: "Toàn thời gian",
    experience: "Không yêu cầu",
    businessSlug: "dien-may-ngoc-minh",
    categorySlug: "shop-nho",
    cover:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1200&q=80&auto=format&fit=crop",
    sponsored: true,
    postedAt: "2026-02-28",
    contactOptions: [
      { label: "Liên hệ", href: "tel:0908998877" },
      { label: "Email", href: "mailto:hr.dienmayngocminh@example.com" },
    ],
  },
  {
    id: "j3",
    slug: "ky-thuat-vien-cham-soc-da-spa-la-dua",
    title: "Kỹ thuật viên chăm sóc da - Spa Lá Dừa",
    summary:
      "Thực hiện liệu trình chăm sóc da theo phác đồ, hỗ trợ tư vấn khách hàng tại quầy.",
    requirements: [
      "Có chứng chỉ spa là lợi thế",
      "Thái độ phục vụ tốt",
      "Làm việc xoay ca",
    ],
    benefits: ["Thu nhập theo tay nghề", "Phụ cấp đào tạo", "Môi trường chuyên nghiệp"],
    location: "Thành phố Trà Vinh",
    salary: "8 - 12 triệu/tháng",
    employmentType: "Toàn thời gian",
    experience: "Từ 1 năm",
    businessSlug: "spa-la-dua-tra-vinh",
    categorySlug: "doanh-nghiep-dich-vu",
    cover:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200&q=80&auto=format&fit=crop",
    sponsored: true,
    postedAt: "2026-02-26",
    contactOptions: [
      { label: "Liên hệ", href: "tel:0939001122" },
      { label: "Đặt lịch phỏng vấn", href: "https://zalo.me/0939001122" },
    ],
  },
  {
    id: "j4",
    slug: "le-tan-homestay-song-nuoc",
    title: "Lễ tân Homestay Sông Nước",
    summary:
      "Tiếp đón khách, nhận đặt phòng và hỗ trợ khách trong suốt thời gian lưu trú.",
    requirements: ["Giao tiếp thân thiện", "Có thể làm cuối tuần", "Biết tiếng Anh cơ bản"],
    benefits: ["Phụ cấp ca tối", "Hỗ trợ chỗ ở", "Xét thưởng theo đánh giá khách"],
    location: "Duyên Hải",
    salary: "6 - 8 triệu/tháng",
    employmentType: "Toàn thời gian",
    experience: "Từ 6 tháng",
    businessSlug: "homestay-song-nuoc-duyen-hai",
    categorySlug: "doanh-nghiep-dich-vu",
    cover:
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80&auto=format&fit=crop",
    postedAt: "2026-02-24",
    contactOptions: [
      { label: "Liên hệ", href: "tel:0912000300" },
      { label: "Gửi CV", href: "mailto:homestaysongnuoc@example.com" },
    ],
  },
  {
    id: "j5",
    slug: "nhan-vien-thu-ngan-ca-sang",
    title: "Nhân viên thu ngân ca sáng",
    summary:
      "Quản lý thu ngân tại quầy, hỗ trợ xuất hóa đơn và kiểm soát đơn hàng trong ca.",
    requirements: ["Cẩn thận, trung thực", "Sử dụng excel cơ bản", "Làm việc đúng giờ"],
    benefits: ["Lương ổn định", "Hỗ trợ ăn trưa", "Thưởng chuyên cần"],
    location: "Thành phố Trà Vinh",
    salary: "5.5 - 7 triệu/tháng",
    employmentType: "Bán thời gian",
    experience: "Không yêu cầu",
    businessSlug: "quan-ba-tu-dac-san-tra-vinh",
    categorySlug: "ho-kinh-doanh",
    cover:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200&q=80&auto=format&fit=crop",
    postedAt: "2026-02-22",
    contactOptions: [{ label: "Liên hệ", href: "tel:0901000200" }],
  },
  {
    id: "j6",
    slug: "nhan-vien-kho-shop-dien-may",
    title: "Nhân viên kho shop điện máy",
    summary:
      "Kiểm kê, nhập xuất hàng và phối hợp giao nhận nội thành cho các đơn lớn.",
    requirements: [
      "Sức khỏe tốt",
      "Biết sử dụng phần mềm kho là lợi thế",
      "Có trách nhiệm",
    ],
    benefits: ["Phụ cấp xăng xe", "Được đào tạo quy trình kho", "Xét tăng lương định kỳ"],
    location: "Thành phố Trà Vinh",
    salary: "7 - 9 triệu/tháng",
    employmentType: "Toàn thời gian",
    experience: "Từ 1 năm",
    businessSlug: "dien-may-ngoc-minh",
    categorySlug: "shop-nho",
    cover:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format&fit=crop",
    postedAt: "2026-02-20",
    contactOptions: [
      { label: "Liên hệ", href: "tel:0908998877" },
      { label: "Gửi CV", href: "mailto:hr.dienmayngocminh@example.com" },
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobPosts.find((item) => item.slug === slug);
}

export function getJobsByCategory(slug: string) {
  return jobPosts.filter((item) => item.categorySlug === slug);
}

export function getJobCategoryBySlug(slug: string) {
  return jobCategories.find((item) => item.slug === slug);
}

export function getSponsoredJobs() {
  return jobPosts.filter((item) => item.sponsored);
}

export function getRelatedJobs(job: JobPost, limit = 6) {
  return jobPosts
    .filter(
      (item) =>
        item.id !== job.id &&
        (item.categorySlug === job.categorySlug ||
          item.businessSlug === job.businessSlug),
    )
    .slice(0, limit);
}

export function getBusinessNameBySlug(slug: string) {
  return businesses.find((item) => item.slug === slug)?.name ?? slug;
}
