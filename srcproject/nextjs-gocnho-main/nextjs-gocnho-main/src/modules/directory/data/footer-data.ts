export type FooterLink = {
  label: string;
  href: string;
};

export type FooterData = {
  brandName: string;
  tagline: string;
  quickLinks: FooterLink[];
  supportLinks: FooterLink[];
  contacts: string[];
};

export const footerData: FooterData = {
  brandName: "Gốc Nhỏ",
  tagline:
    "Nền tảng kết nối dịch vụ, việc làm và doanh nghiệp địa phương theo cách rõ ràng, đáng tin cậy.",
  quickLinks: [
    { label: "Trang chủ", href: "/" },
    { label: "Tìm kiếm", href: "/search" },
    { label: "Doanh nghiệp", href: "/doanh-nghiep" },
    { label: "Blog", href: "/blog" },
  ],
  supportLinks: [
    { label: "Giới thiệu", href: "/gioi-thieu" },
    { label: "Tuyển dụng", href: "/tuyen-dung" },
    { label: "Chính sách riêng tư", href: "/chinh-sach-rieng-tu" },
    { label: "Điều khoản sử dụng", href: "/dieu-khoan-su-dung" },
  ],
  contacts: [
    "Email: hello@gocnho.vn",
    "Hotline: 0909 000 888",
    "Địa chỉ: Trà Vinh, Việt Nam",
  ],
};
