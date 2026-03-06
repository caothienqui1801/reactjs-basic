"use client";

import { useEffect, useMemo, useState } from "react";
import { adPackages, posts } from "../data/mock-data";
import {
  getBusinessPosts,
  getBusinessProfile,
  getRegisteredPackages,
  registerPackage,
  saveBusinessPosts,
  saveBusinessProfile,
} from "../client-storage";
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

export function BusinessDashboard() {
  const [businessName, setBusinessName] = useState("");
  const [district, setDistrict] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postPrice, setPostPrice] = useState("");
  const [localPosts, setLocalPosts] = useState<DirectoryPost[]>([]);
  const [registeredList, setRegisteredList] = useState<string[]>([]);
  const registered = useMemo(() => registeredList, [registeredList]);

  useEffect(() => {
    const profile = getBusinessProfile();
    setBusinessName(profile?.name ?? "");
    setDistrict(profile?.district ?? "");
    setLocalPosts(getBusinessPosts());
    setRegisteredList(getRegisteredPackages());
  }, []);

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Business dashboard</h1>
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            saveBusinessProfile({
              id: "local-business",
              userId: "local-user",
              slug: slugify(businessName),
              name: businessName,
              description: "Cap nhat tu dashboard",
              phone: "",
              address: "",
              district,
              banner: "",
            });
          }}
        >
          <input
            className={styles.input}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Ten doanh nghiep"
          />
          <input
            className={styles.input}
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="Khu vuc"
          />
          <button className={styles.button} type="submit">
            Luu ho so doanh nghiep
          </button>
        </form>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Tao bai dang (pending)</h2>
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            const newPost: DirectoryPost = {
              id: `local-${Date.now()}`,
              slug: slugify(postTitle),
              title: postTitle,
              summary: "Bai dang moi tu dashboard",
              categorySlug: "dich-vu",
              categoryName: "Dich vu",
              locationSlug: "thanh-pho-tra-vinh",
              locationName: "Thanh pho Tra Vinh",
              district: district || "Thanh pho Tra Vinh",
              businessSlug: slugify(businessName || "doanh-nghiep"),
              businessName: businessName || "Doanh nghiep",
              postType: "service",
              price: Number(postPrice) || 0,
              cover: posts[0]?.cover ?? "",
              featured: false,
              status: "pending",
              createdAt: new Date().toISOString(),
              likes: 0,
              weeklyViews: 0,
            };
            const next = [newPost, ...localPosts];
            setLocalPosts(next);
            saveBusinessPosts(next);
            setPostTitle("");
            setPostPrice("");
          }}
        >
          <input
            className={styles.input}
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            placeholder="Tieu de bai dang"
          />
          <input
            className={styles.input}
            value={postPrice}
            onChange={(e) => setPostPrice(e.target.value)}
            placeholder="Gia"
          />
          <button className={styles.button} type="submit">
            Tao bai dang
          </button>
        </form>

        <div className={styles.list} style={{ marginTop: 10 }}>
          {localPosts.map((post) => (
            <div className={styles.row} key={post.id}>
              {post.title} - {post.status}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Goi quang cao</h2>
        <div className={styles.list}>
          {adPackages.map((pkg) => (
            <div className={styles.row} key={pkg.id}>
              <div>
                {pkg.name} - {pkg.days} ngay -{" "}
                {pkg.price.toLocaleString("vi-VN")} VND
              </div>
              <button
                className={styles.button}
                type="button"
                disabled={registered.includes(pkg.id)}
                onClick={() => {
                  registerPackage(pkg.id);
                  setRegisteredList(getRegisteredPackages());
                }}
              >
                {registered.includes(pkg.id) ? "Da dang ky" : "Dang ky"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
