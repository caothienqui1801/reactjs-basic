export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  categorySlug: string;
  tags: string[];
  author: string;
  publishedAt: string;
  readingMinutes: number;
  featured?: boolean;
};

export const blogCategories: BlogCategory[] = [
  {
    slug: "kinh-nghiem-mua-ban",
    name: "Kinh nghiệm mua bán",
    description: "Mẹo thực tế giúp người dùng giao dịch an toàn và hiệu quả.",
  },
  {
    slug: "phat-trien-doanh-nghiep",
    name: "Phát triển doanh nghiệp",
    description: "Ý tưởng và quy trình tăng trưởng cho doanh nghiệp địa phương.",
  },
  {
    slug: "doi-song-dia-phuong",
    name: "Đời sống địa phương",
    description: "Câu chuyện và xu hướng tiêu dùng quanh bạn.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b-1",
    slug: "7-cach-kiem-tra-doanh-nghiep-truoc-khi-hop-tac",
    title: "7 cách kiểm tra doanh nghiệp trước khi hợp tác",
    excerpt:
      "Checklist ngắn giúp bạn đánh giá độ uy tín của doanh nghiệp chỉ trong vài phút.",
    content: [
      "Bước đầu tiên là kiểm tra thông tin pháp lý và địa chỉ hoạt động rõ ràng. Bạn nên ưu tiên những đơn vị có hồ sơ minh bạch, có website và kênh liên hệ ổn định.",
      "Tiếp theo, đọc đánh giá của khách hàng gần đây thay vì chỉ nhìn số sao tổng quan. Bình luận mới phản ánh chất lượng dịch vụ hiện tại chính xác hơn.",
      "Nếu có thể, hãy yêu cầu báo giá hoặc hợp đồng mẫu trước. Một quy trình làm việc rõ ràng là dấu hiệu doanh nghiệp vận hành nghiêm túc.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "kinh-nghiem-mua-ban",
    tags: ["uy tín", "hợp tác", "doanh nghiệp"],
    author: "Biên tập Gốc Nhỏ",
    publishedAt: "2026-02-22",
    readingMinutes: 6,
    featured: true,
  },
  {
    id: "b-2",
    slug: "toi-uu-trang-ho-so-doanh-nghiep-de-ra-don-nhanh-hon",
    title: "Tối ưu trang hồ sơ doanh nghiệp để ra đơn nhanh hơn",
    excerpt:
      "Những điểm bạn cần chỉnh trong hồ sơ để tăng chuyển đổi mà không cần quảng cáo lớn.",
    content: [
      "Ảnh đại diện và ảnh bìa chất lượng cao giúp tăng niềm tin ngay từ lần xem đầu tiên. Tránh dùng ảnh mờ hoặc thiếu ánh sáng.",
      "Phần mô tả nên tập trung vào lợi ích cụ thể, ví dụ thời gian xử lý, khu vực phục vụ và mức giá tham khảo.",
      "Đừng quên cập nhật các minh chứng như giấy phép, chứng nhận hoặc phản hồi từ khách hàng cũ để tăng tính thuyết phục.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "phat-trien-doanh-nghiep",
    tags: ["tăng trưởng", "chuyển đổi", "profile"],
    author: "Hà Minh",
    publishedAt: "2026-02-18",
    readingMinutes: 5,
    featured: true,
  },
  {
    id: "b-3",
    slug: "3-xu-huong-mua-sam-dia-phuong-nam-2026",
    title: "3 xu hướng mua sắm địa phương năm 2026",
    excerpt:
      "Người dùng ưu tiên trải nghiệm gì khi chọn dịch vụ và cửa hàng quanh khu vực sống.",
    content: [
      "Xu hướng thứ nhất là tìm kiếm thông tin trước khi quyết định. Người mua muốn xem rõ giá, ảnh thật và đánh giá gần nhất.",
      "Thứ hai, tốc độ phản hồi là yếu tố cạnh tranh lớn. Nhiều khách hàng rời đi nếu phải chờ quá lâu cho một câu trả lời cơ bản.",
      "Cuối cùng, yếu tố cộng đồng ngày càng quan trọng. Doanh nghiệp có hoạt động tích cực tại địa phương thường được ưu tiên lựa chọn.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "doi-song-dia-phuong",
    tags: ["xu hướng", "tiêu dùng", "địa phương"],
    author: "Biên tập Gốc Nhỏ",
    publishedAt: "2026-02-10",
    readingMinutes: 4,
  },
  {
    id: "b-4",
    slug: "cach-viet-noi-dung-dang-tin-hieu-qua-cho-nganh-dich-vu",
    title: "Cách viết nội dung đăng tin hiệu quả cho ngành dịch vụ",
    excerpt:
      "Cấu trúc nội dung đơn giản giúp bài đăng rõ ràng, tăng tỷ lệ khách hàng nhắn tin.",
    content: [
      "Bạn có thể dùng công thức 3 phần: nêu nhu cầu, đưa giải pháp, thêm bằng chứng. Cách này giúp bài viết mạch lạc và dễ đọc.",
      "Khi nêu giá, hãy bổ sung phạm vi áp dụng và điều kiện đi kèm. Điều này giảm tình trạng hỏi đi hỏi lại và hạn chế hiểu lầm.",
      "Kết bài nên có lời kêu gọi hành động cụ thể như: nhắn tin để nhận báo giá trong ngày hoặc đặt lịch tư vấn miễn phí.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "phat-trien-doanh-nghiep",
    tags: ["content", "đăng tin", "dịch vụ"],
    author: "Lan Chi",
    publishedAt: "2026-01-28",
    readingMinutes: 7,
  },
  {
    id: "b-5",
    slug: "meo-san-khuyen-mai-that-su-co-loi-cho-nguoi-mua",
    title: "Mẹo săn khuyến mãi thật sự có lợi cho người mua",
    excerpt:
      "Không phải ưu đãi nào cũng tốt, đây là cách lọc nhanh để mua đúng nhu cầu.",
    content: [
      "Trước khi mua, hãy xác định mục tiêu sử dụng để tránh bị thu hút bởi giảm giá không cần thiết. Giảm sâu không đồng nghĩa phù hợp.",
      "So sánh ít nhất 2 đơn vị cùng phân khúc trong vòng 5 phút giúp bạn biết mức giá thị trường, từ đó quyết định chính xác hơn.",
      "Kiểm tra chính sách đổi trả và bảo hành luôn là bước bắt buộc, đặc biệt với sản phẩm giá trị cao.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "kinh-nghiem-mua-ban",
    tags: ["khuyến mãi", "người mua", "mẹo"],
    author: "Nhật Linh",
    publishedAt: "2026-01-19",
    readingMinutes: 5,
  },
  {
    id: "b-6",
    slug: "tai-sao-phan-hoi-khach-hang-nhanh-lai-giu-chan-nguoi-mua",
    title: "Tại sao phản hồi khách hàng nhanh lại giữ chân người mua",
    excerpt:
      "Tốc độ phản hồi là lợi thế cạnh tranh dễ áp dụng nhất cho doanh nghiệp nhỏ.",
    content: [
      "Trong môi trường cạnh tranh cao, khách hàng thường nhắn cùng lúc nhiều nơi. Đơn vị phản hồi nhanh và rõ ràng sẽ có cơ hội chốt cao hơn.",
      "Bạn nên chuẩn hóa mẫu trả lời cho các câu hỏi lặp lại như giá, thời gian giao, khu vực phục vụ để tiết kiệm thời gian đội ngũ.",
      "Theo dõi tỷ lệ phản hồi trong 15 phút đầu sẽ giúp bạn biết khung giờ cao điểm và bố trí nhân sự hiệu quả hơn.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "doi-song-dia-phuong",
    tags: ["chăm sóc khách hàng", "tăng đơn", "vận hành"],
    author: "Biên tập Gốc Nhỏ",
    publishedAt: "2026-01-12",
    readingMinutes: 6,
  },
  {
    id: "b-7",
    slug: "5-buoc-chuan-bi-ngan-sach-quang-cao-cho-cua-hang-nho",
    title: "5 bước chuẩn bị ngân sách quảng cáo cho cửa hàng nhỏ",
    excerpt:
      "Một kế hoạch ngân sách đơn giản giúp doanh nghiệp nhỏ chạy quảng cáo hiệu quả hơn.",
    content: [
      "Trước hết, bạn cần xác định mục tiêu rõ ràng như tăng tin nhắn, tăng cuộc gọi hay tăng lượt ghé cửa hàng. Mỗi mục tiêu sẽ có cách chia ngân sách khác nhau.",
      "Hãy dành tối thiểu 10 đến 15 phần trăm ngân sách cho giai đoạn thử nghiệm. Giai đoạn này giúp bạn tìm đúng nhóm khách hàng trước khi mở rộng.",
      "Sau mỗi tuần, nên so sánh chi phí và kết quả để điều chỉnh. Không nên giữ một chiến dịch kém hiệu quả quá lâu.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "phat-trien-doanh-nghiep",
    tags: ["quảng cáo", "ngân sách", "cửa hàng nhỏ"],
    author: "Minh Quân",
    publishedAt: "2026-01-08",
    readingMinutes: 6,
  },
  {
    id: "b-8",
    slug: "cach-doc-danh-gia-khach-hang-de-tranh-mua-sai",
    title: "Cách đọc đánh giá khách hàng để tránh mua sai",
    excerpt:
      "Không phải bình luận nào cũng đáng tin, đây là cách lọc đánh giá nhanh và chính xác.",
    content: [
      "Bạn nên ưu tiên các bình luận có nêu tình huống cụ thể thay vì nhận xét chung chung. Nội dung càng chi tiết thì càng có giá trị tham khảo.",
      "Hãy chú ý mốc thời gian của đánh giá. Những phản hồi gần đây phản ánh đúng chất lượng hiện tại hơn các bình luận cũ.",
      "Nếu có nhiều đánh giá trái chiều, bạn nên xem cách đơn vị phản hồi khiếu nại. Cách xử lý vấn đề nói lên mức độ chuyên nghiệp.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "kinh-nghiem-mua-ban",
    tags: ["đánh giá", "mua sắm", "kinh nghiệm"],
    author: "Biên tập Gốc Nhỏ",
    publishedAt: "2026-01-03",
    readingMinutes: 5,
  },
  {
    id: "b-9",
    slug: "thoi-quen-mua-sam-cuoi-tuan-cua-nguoi-dung-tre",
    title: "Thói quen mua sắm cuối tuần của người dùng trẻ",
    excerpt:
      "Những hành vi tiêu dùng phổ biến giúp doanh nghiệp lên lịch đăng bài và ưu đãi hợp lý.",
    content: [
      "Người dùng trẻ thường tìm kiếm sản phẩm vào buổi tối và cuối tuần. Việc đăng bài đúng khung giờ có thể tăng tương tác rõ rệt.",
      "Họ có xu hướng ưu tiên cửa hàng trả lời nhanh và thông tin giá minh bạch. Tốc độ phản hồi vẫn là lợi thế cạnh tranh lớn.",
      "Các ưu đãi ngắn hạn trong 24 giờ thường tạo hiệu ứng quyết định nhanh hơn so với ưu đãi kéo dài nhiều tuần.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "doi-song-dia-phuong",
    tags: ["người dùng trẻ", "mua sắm", "cuối tuần"],
    author: "Khánh Vy",
    publishedAt: "2025-12-28",
    readingMinutes: 4,
  },
  {
    id: "b-10",
    slug: "lam-sao-de-gia-san-pham-de-hieu-ngay-tren-bai-dang",
    title: "Làm sao để giá sản phẩm dễ hiểu ngay trên bài đăng",
    excerpt:
      "Trình bày bảng giá rõ ràng giúp giảm tin nhắn hỏi lại và tăng tỷ lệ chốt đơn.",
    content: [
      "Bạn nên ghi mức giá theo từng gói thay vì một con số chung. Cách này giúp khách hàng đối chiếu nhu cầu nhanh hơn.",
      "Nếu có phụ phí, hãy ghi cụ thể điều kiện áp dụng ngay dưới bảng giá. Minh bạch sớm giúp tránh mất niềm tin.",
      "Thêm một ví dụ báo giá thực tế sẽ giúp khách hàng hình dung tổng chi phí dễ hơn.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "phat-trien-doanh-nghiep",
    tags: ["bảng giá", "bài đăng", "chuyển đổi"],
    author: "Lan Chi",
    publishedAt: "2025-12-21",
    readingMinutes: 5,
  },
  {
    id: "b-11",
    slug: "4-meo-giao-tiep-khi-thuong-luong-gia-voi-nha-cung-cap",
    title: "4 mẹo giao tiếp khi thương lượng giá với nhà cung cấp",
    excerpt:
      "Chuẩn bị dữ liệu trước khi đàm phán giúp bạn đạt mức giá tốt mà vẫn giữ quan hệ lâu dài.",
    content: [
      "Nên bắt đầu bằng khối lượng và tần suất mua dự kiến để nhà cung cấp thấy tiềm năng hợp tác dài hạn.",
      "Hãy đưa mốc ngân sách cụ thể thay vì chỉ nói muốn rẻ hơn. Đàm phán có dữ liệu luôn hiệu quả hơn đàm phán cảm tính.",
      "Kết thúc buổi trao đổi bằng các điều khoản rõ ràng về thời gian giao và chính sách đổi trả.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1551135049-8a33b5883817?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "kinh-nghiem-mua-ban",
    tags: ["thương lượng", "nhà cung cấp", "giá"],
    author: "Nhật Linh",
    publishedAt: "2025-12-16",
    readingMinutes: 6,
  },
  {
    id: "b-12",
    slug: "vi-sao-cac-gian-hang-dia-phuong-nen-dau-tu-anh-that",
    title: "Vì sao các gian hàng địa phương nên đầu tư ảnh thật",
    excerpt:
      "Ảnh thật giúp tăng độ tin cậy và giảm tỷ lệ hoàn trả trong mua bán trực tuyến.",
    content: [
      "Người mua thường bỏ qua bài đăng dùng ảnh quá chung chung. Họ muốn thấy sản phẩm thực tế và bối cảnh sử dụng.",
      "Bạn có thể chụp ảnh bằng điện thoại nếu đủ sáng và bố cục rõ ràng. Không nhất thiết cần thiết bị đắt tiền.",
      "Thêm ảnh cận cảnh và ảnh tổng thể trong cùng bài đăng sẽ giúp khách hàng đánh giá nhanh hơn.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "doi-song-dia-phuong",
    tags: ["ảnh thật", "gian hàng", "địa phương"],
    author: "Biên tập Gốc Nhỏ",
    publishedAt: "2025-12-09",
    readingMinutes: 4,
  },
  {
    id: "b-13",
    slug: "3-chi-so-can-theo-doi-moi-tuan-khi-ban-hang-online",
    title: "3 chỉ số cần theo dõi mỗi tuần khi bán hàng online",
    excerpt:
      "Theo dõi đúng chỉ số giúp bạn biết chiến dịch nào đang tạo doanh thu thật.",
    content: [
      "Chỉ số đầu tiên là tỷ lệ phản hồi trong 15 phút, vì nó ảnh hưởng trực tiếp đến khả năng chốt đơn.",
      "Thứ hai là tỷ lệ chuyển đổi từ tin nhắn sang đơn hàng. Nếu tỷ lệ thấp, bạn cần xem lại nội dung tư vấn và báo giá.",
      "Cuối cùng là doanh thu ròng sau chi phí quảng cáo và vận hành để tránh tăng đơn nhưng giảm lợi nhuận.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "phat-trien-doanh-nghiep",
    tags: ["chỉ số", "bán hàng online", "doanh thu"],
    author: "Hà Minh",
    publishedAt: "2025-12-02",
    readingMinutes: 6,
  },
  {
    id: "b-14",
    slug: "mua-do-gia-tot-nhung-van-dam-bao-chat-luong-nhu-the-nao",
    title: "Mua đồ giá tốt nhưng vẫn đảm bảo chất lượng như thế nào",
    excerpt:
      "Một quy trình 3 bước để mua được sản phẩm phù hợp mà không tốn thêm chi phí sửa sai.",
    content: [
      "Bước đầu là xác định tiêu chí quan trọng nhất như độ bền, bảo hành hay thời gian giao hàng.",
      "Bước hai là lập bảng so sánh ngắn giữa 2 đến 3 lựa chọn để nhìn ra chênh lệch giá trị thực.",
      "Bước cuối cùng là xác nhận chính sách hậu mãi trước khi thanh toán để giảm rủi ro.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "kinh-nghiem-mua-ban",
    tags: ["giá tốt", "chất lượng", "mua sắm thông minh"],
    author: "Minh Quân",
    publishedAt: "2025-11-25",
    readingMinutes: 5,
  },
  {
    id: "b-15",
    slug: "cach-tao-uu-dai-theo-mua-giup-cua-hang-tang-khach-quen",
    title: "Cách tạo ưu đãi theo mùa giúp cửa hàng tăng khách quen",
    excerpt:
      "Ưu đãi theo mùa đúng thời điểm sẽ giúp tăng doanh thu và tần suất quay lại của khách hàng.",
    content: [
      "Bạn nên dựa vào hành vi mua hàng theo thời điểm thay vì giảm giá đại trà quanh năm.",
      "Một chương trình ưu đãi nên có thời hạn rõ ràng, điều kiện đơn giản và truyền thông trước ít nhất một tuần.",
      "Sau mỗi đợt, hãy lưu lại dữ liệu khách hàng quay lại để tối ưu ưu đãi cho mùa tiếp theo.",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1400&q=80",
    categorySlug: "doi-song-dia-phuong",
    tags: ["ưu đãi", "khách quen", "theo mùa"],
    author: "Khánh Vy",
    publishedAt: "2025-11-19",
    readingMinutes: 5,
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogCategoryBySlug(slug: string) {
  return blogCategories.find((category) => category.slug === slug);
}

export function getBlogsByCategory(slug: string) {
  return blogPosts.filter((post) => post.categorySlug === slug);
}
