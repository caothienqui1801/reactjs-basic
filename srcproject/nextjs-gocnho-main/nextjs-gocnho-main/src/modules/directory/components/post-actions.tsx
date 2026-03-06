"use client";

import { useEffect, useState } from "react";
import { addHistory, getFavorites, toggleFavorite } from "../client-storage";
import styles from "../styles/dashboard.module.scss";

type Props = {
  slug: string;
};

export function PostActions({ slug }: Props) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(getFavorites().includes(slug));
    addHistory(slug);
  }, [slug]);

  return (
    <button
      className={styles.button}
      type="button"
      onClick={() => {
        const next = toggleFavorite(slug);
        setLiked(next.includes(slug));
      }}
    >
      {liked ? "Bỏ yêu thích" : "Lưu yêu thích"}
    </button>
  );
}
