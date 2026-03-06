"use client";

import type { BusinessProfile, DirectoryPost } from "./types";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getFavorites() {
  return read<string[]>("tv_favorites", []);
}

export function toggleFavorite(postSlug: string) {
  const current = getFavorites();
  const next = current.includes(postSlug)
    ? current.filter((item) => item !== postSlug)
    : [...current, postSlug];
  write("tv_favorites", next);
  return next;
}

export function addHistory(postSlug: string) {
  const current = read<string[]>("tv_history", []);
  const next = [postSlug, ...current.filter((item) => item !== postSlug)].slice(0, 30);
  write("tv_history", next);
}

export function getHistory() {
  return read<string[]>("tv_history", []);
}

export function getBusinessPosts() {
  return read<DirectoryPost[]>("tv_business_posts", []);
}

export function saveBusinessPosts(posts: DirectoryPost[]) {
  write("tv_business_posts", posts);
}

export function getBusinessProfile() {
  return read<BusinessProfile | null>("tv_business_profile", null);
}

export function saveBusinessProfile(profile: BusinessProfile) {
  write("tv_business_profile", profile);
}

export function getRegisteredPackages() {
  return read<string[]>("tv_ad_packages", []);
}

export function registerPackage(id: string) {
  const ids = getRegisteredPackages();
  if (!ids.includes(id)) {
    write("tv_ad_packages", [...ids, id]);
  }
}
