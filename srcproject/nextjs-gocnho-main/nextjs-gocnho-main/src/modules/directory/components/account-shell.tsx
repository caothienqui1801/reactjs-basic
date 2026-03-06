"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BookHeart,
  BriefcaseBusiness,
  Clock3,
  FileText,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  UserCircle2,
  X,
} from "lucide-react";
import {
  clearClientSession,
  getClientSession,
} from "@/modules/auth/session/session-storage";
import { useAccountSidebar } from "./account-sidebar-context";
import styles from "../styles/account.module.scss";

type Props = {
  children: React.ReactNode;
};

export function AccountShell({ children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [sessionRole, setSessionRole] = useState<"user" | "business" | null>(null);
  const sidebarContext = useAccountSidebar();
  const sidebarOpen = sidebarContext?.accountSidebarOpen ?? false;

  useEffect(() => {
    setSessionRole(getClientSession()?.role ?? null);
  }, []);

  const baseLinks = [
    { href: "/tai-khoan", label: "Tổng quan", icon: LayoutDashboard },
    { href: "/tai-khoan/lich-su", label: "Lịch sử xem", icon: Clock3 },
    { href: "/tai-khoan/yeu-thich", label: "Đã yêu thích", icon: BookHeart },
  ];

  const businessLinks =
    sessionRole === "business"
      ? [
          { href: "/tai-khoan/doanh-nghiep", label: "Hồ sơ doanh nghiệp", icon: BriefcaseBusiness },
          { href: "/tai-khoan/doanh-nghiep/bai-dang", label: "Bài đăng doanh nghiệp", icon: FileText },
          { href: "/tai-khoan/doanh-nghiep/goi-quang-cao", label: "Gói quảng cáo", icon: PackageCheck },
        ]
      : [];

  return (
    <div className={styles.accountWrap}>
      {sidebarContext?.isAccountRoute ? (
        <button
          type="button"
          className={`${styles.sidebarBackdrop} ${sidebarOpen ? styles.sidebarBackdropOpen : ""}`}
          onClick={() => sidebarContext.setAccountSidebarOpen(false)}
          aria-label="Đóng tab tài khoản"
        />
      ) : null}

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ""}`.trim()}>
        <div className={styles.sidebarHead}>
          <div className={styles.sidebarTitle}>
            <UserCircle2 size={16} style={{ marginRight: 6, verticalAlign: "text-bottom" }} />
            Tài khoản
          </div>
          <button
            type="button"
            className={styles.sidebarClose}
            onClick={() => sidebarContext?.setAccountSidebarOpen(false)}
            aria-label="Đóng tab tài khoản"
          >
            <X size={16} />
          </button>
        </div>
        <nav className={styles.menu}>
          {[...baseLinks, ...businessLinks].map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.item} ${active ? styles.itemActive : ""}`.trim()}
                onClick={() => sidebarContext?.setAccountSidebarOpen(false)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            className={`${styles.item} ${styles.logoutItem}`.trim()}
            onClick={() => {
              sidebarContext?.setAccountSidebarOpen(false);
              clearClientSession();
              router.replace("/dang-nhap");
            }}
          >
            <LogOut size={16} />
            <span>Đăng xuất</span>
          </button>
        </nav>
      </aside>
      <section className={styles.content}>{children}</section>
    </div>
  );
}
