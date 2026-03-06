"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CircleDot,
  CreditCard,
  Eye,
  Heart,
  MapPinHouse,
  NotebookPen,
  Store,
} from "lucide-react";
import {
  getClientSession,
  type ClientSession,
} from "@/modules/auth/session/session-storage";
import {
  getBusinessPosts,
  getBusinessProfile,
  getFavorites,
  getHistory,
  getRegisteredPackages,
  registerPackage,
  saveBusinessPosts,
  saveBusinessProfile,
} from "../client-storage";
import { adPackages, posts } from "../data/mock-data";
import type { DirectoryPost } from "../types";
import styles from "../styles/dashboard.module.scss";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function AccountOverviewPanel() {
  const [session, setSession] = useState<ClientSession | null>(null);
  const [historyCount, setHistoryCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    setSession(getClientSession());
    setHistoryCount(getHistory().length);
    setFavoriteCount(getFavorites().length);
  }, []);

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Trang tài khoản Gốc Nhỏ</h1>
      <p>
        <strong>Họ tên:</strong> {session?.fullName}
      </p>
      <p>
        <strong>Email:</strong> {session?.email}
      </p>
      <p>
        <strong>Vai trò:</strong>{" "}
        {session?.role === "business" ? "Doanh nghiệp" : "Người dùng"}
      </p>
      <div className={styles.list} style={{ marginTop: 10 }}>
        <div className={styles.row}>
          <Eye size={15} /> Lịch sử đã xem: {historyCount}
        </div>
        <div className={styles.row}>
          <Heart size={15} /> Bài đăng yêu thích: {favoriteCount}
        </div>
      </div>
    </section>
  );
}

export function AccountHistoryPanel() {
  const [items, setItems] = useState<(typeof posts)[number][]>([]);

  useEffect(() => {
    const next = getHistory()
      .map((slug) => posts.find((post) => post.slug === slug))
      .filter((item): item is (typeof posts)[number] => Boolean(item));
    setItems(next);
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Lịch sử xem bài đăng</h2>
      <div className={styles.list}>
        {items.length ? (
          items.map((item) => (
            <div className={styles.row} key={item.id}>
              {item.title}
            </div>
          ))
        ) : (
          <p>Bạn chưa xem bài đăng nào.</p>
        )}
      </div>
    </section>
  );
}

export function AccountFavoritesPanel() {
  const [items, setItems] = useState<(typeof posts)[number][]>([]);

  useEffect(() => {
    const favoriteIds = getFavorites();
    setItems(posts.filter((post) => favoriteIds.includes(post.slug)));
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Danh sách yêu thích</h2>
      <div className={styles.list}>
        {items.length ? (
          items.map((item) => (
            <div className={styles.row} key={item.id}>
              {item.title}
            </div>
          ))
        ) : (
          <p>Bạn chưa lưu bài đăng yêu thích.</p>
        )}
      </div>
    </section>
  );
}

export function BusinessProfilePanel() {
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const profile = getBusinessProfile();
    if (!profile) return;
    setName(profile.name ?? "");
    setDistrict(profile.district ?? "");
    setAddress(profile.address ?? "");
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Hồ sơ doanh nghiệp</h2>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          saveBusinessProfile({
            id: "business-local",
            userId: "u-business-local",
            slug: slugify(name || "doanh-nghiep"),
            name,
            description: "Hồ sơ doanh nghiệp được cập nhật từ trang tài khoản.",
            phone: "",
            address,
            district,
            banner: "",
          });
        }}
      >
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên doanh nghiệp"
        />
        <input
          className={styles.input}
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          placeholder="Khu vực"
        />
        <input
          className={styles.input}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Địa chỉ"
        />
        <button className={styles.button} type="submit">
          <Store size={15} /> Lưu hồ sơ
        </button>
      </form>
    </section>
  );
}

export function BusinessPostsPanel() {
  const [localPosts, setLocalPosts] = useState<DirectoryPost[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [district, setDistrict] = useState("Thành phố Trà Vinh");
  const [profileSlug, setProfileSlug] = useState("doanh-nghiep");
  const [profileName, setProfileName] = useState("Doanh nghiệp");

  useEffect(() => {
    setLocalPosts(getBusinessPosts());
    const profile = getBusinessProfile();
    if (!profile) return;
    setProfileSlug(profile.slug ?? "doanh-nghiep");
    setProfileName(profile.name ?? "Doanh nghiệp");
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Quản lý bài đăng doanh nghiệp</h2>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          const newPost: DirectoryPost = {
            id: `biz-${Date.now()}`,
            slug: slugify(title),
            title,
            summary: "Bài đăng mới từ tài khoản doanh nghiệp.",
            categorySlug: "dich-vu",
            categoryName: "Dịch vụ",
            locationSlug: "thanh-pho-tra-vinh",
            locationName: "Thành phố Trà Vinh",
            district,
            businessSlug: profileSlug,
            businessName: profileName,
            postType: "service",
            price: Number(price) || 0,
            cover: posts[0]?.cover ?? "",
            featured: false,
            status: "pending",

            // ✅ THÊM 3 FIELD NÀY
            createdAt: new Date().toISOString(),
            likes: 0,
            weeklyViews: 0,
          };
          const next = [newPost, ...localPosts];
          setLocalPosts(next);
          saveBusinessPosts(next);
          setTitle("");
          setPrice("");
        }}
      >
        <input
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tiêu đề bài đăng"
        />
        <input
          className={styles.input}
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          placeholder="Khu vực"
        />
        <input
          className={styles.input}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Giá"
        />
        <button className={styles.button} type="submit">
          <NotebookPen size={15} /> Tạo bài đăng
        </button>
      </form>
      <div className={styles.list} style={{ marginTop: 12 }}>
        {localPosts.length ? (
          localPosts.map((post) => (
            <div className={styles.row} key={post.id}>
              <CircleDot size={14} /> {post.title} (
              {post.status === "pending" ? "Đang chờ duyệt" : "Đã duyệt"})
            </div>
          ))
        ) : (
          <p>Chưa có bài đăng doanh nghiệp.</p>
        )}
      </div>
    </section>
  );
}

export function BusinessAdsPanel() {
  const [selected, setSelected] = useState<string[]>([]);
  const selectedSet = useMemo(() => new Set(selected), [selected]);

  useEffect(() => {
    setSelected(getRegisteredPackages());
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Đăng ký gói quảng cáo</h2>
      <div className={styles.list}>
        {adPackages.map((pkg) => (
          <div className={styles.row} key={pkg.id}>
            <p>
              <strong>{pkg.name}</strong> - {pkg.days} ngày -{" "}
              {pkg.price.toLocaleString("vi-VN")}đ
            </p>
            <p>
              <MapPinHouse size={14} /> Slot featured: {pkg.featuredSlots} |
              Banner: {pkg.bannerSlots}
            </p>
            <button
              className={styles.button}
              type="button"
              disabled={selectedSet.has(pkg.id)}
              onClick={() => {
                registerPackage(pkg.id);
                setSelected(getRegisteredPackages());
              }}
            >
              <CreditCard size={15} />
              {selectedSet.has(pkg.id) ? " Đã đăng ký" : " Đăng ký gói"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
