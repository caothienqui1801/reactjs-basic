"use client";

import { useEffect, useState } from "react";
import { posts } from "../data/mock-data";
import {
  getClientSession,
  type ClientSession,
} from "@/modules/auth/session/session-storage";
import { getFavorites, getHistory } from "../client-storage";
import { ListingCard } from "./listing-card";
import styles from "../styles/dashboard.module.scss";

export function UserDashboard() {
  const [session, setSession] = useState<ClientSession | null>(null);
  const [favoritePosts, setFavoritePosts] = useState<(typeof posts)[number][]>([]);
  const [viewedPosts, setViewedPosts] = useState<(typeof posts)[number][]>([]);

  useEffect(() => {
    setSession(getClientSession());

    const favorites = getFavorites();
    setFavoritePosts(posts.filter((post) => favorites.includes(post.slug)));

    const history = getHistory();
    setViewedPosts(
      history
        .map((slug) => posts.find((post) => post.slug === slug))
        .filter((item): item is (typeof posts)[number] => Boolean(item)),
    );
  }, []);

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Trang ca nhan</h1>
        <p>{session?.fullName}</p>
        <p>{session?.email}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Bai dang yeu thich</h2>
        <div className={styles.list}>
          {favoritePosts.length ? (
            favoritePosts.map((post) => <ListingCard key={post.id} post={post} />)
          ) : (
            <p>Ban chua luu bai dang nao.</p>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Lich su xem</h2>
        <div className={styles.list}>
          {viewedPosts.length ? viewedPosts.map((post) => <div key={post.id}>{post.title}</div>) : <p>Chua co lich su.</p>}
        </div>
      </section>
    </>
  );
}
