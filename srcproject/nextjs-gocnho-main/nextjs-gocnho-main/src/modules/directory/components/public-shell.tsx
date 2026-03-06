"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  BookUser,
  BriefcaseBusiness,
  Menu,
  NotebookPen,
  Search,
  Shapes,
  User,
  X,
} from "lucide-react";
import {
  clearClientSession,
  getClientSession,
  type ClientSession,
} from "@/modules/auth/session/session-storage";
import { AccountSidebarContext } from "@/modules/directory/components/account-sidebar-context";
import { footerData } from "@/modules/directory/data/footer-data";
import { posts } from "@/modules/directory/data/mock-data";
import styles from "../styles/public-shell.module.scss";

type Props = {
  children: React.ReactNode;
};

export function PublicShell({ children }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<ClientSession | null>(null);
  const [showNav, setShowNav] = useState(true);
  const [accountSidebarOpen, setAccountSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const searchPanelRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchButtonRef = useRef<HTMLButtonElement | null>(null);
  const desktopSearchButtonRef = useRef<HTMLButtonElement | null>(null);
  const isAccountRoute = pathname?.startsWith("/tai-khoan") ?? false;

  const suggestionPool = useMemo(() => {
    const values = posts.flatMap((item) => [
      item.title,
      item.categoryName,
      item.businessName,
      item.locationName,
    ]);
    return Array.from(new Set(values)).slice(0, 24);
  }, []);

  const searchSuggestions = useMemo(() => {
    const value = searchKeyword.trim().toLowerCase();
    if (!value) return suggestionPool.slice(0, 6);
    return suggestionPool
      .filter((item) => item.toLowerCase().includes(value))
      .slice(0, 6);
  }, [searchKeyword, suggestionPool]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setMounted(true);
      setSession(getClientSession());
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        setShowNav(true);
      } else if (currentScrollY > lastScrollY) {
        setShowNav(false);
      } else if (currentScrollY < lastScrollY) {
        setShowNav(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountOpen(false);
    setAccountSidebarOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    setSearchKeyword(searchParams.get("keyword") ?? "");
  }, [searchParams]);

  useEffect(() => {
    if (!searchOpen) return;

    const handleOutsideSearchClick = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const clickedInsideSearchPanel =
        searchPanelRef.current?.contains(target) ?? false;
      const clickedSearchToggleButton =
        (mobileSearchButtonRef.current?.contains(target) ?? false) ||
        (desktopSearchButtonRef.current?.contains(target) ?? false);

      if (!clickedInsideSearchPanel && !clickedSearchToggleButton) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideSearchClick);
    document.addEventListener("touchstart", handleOutsideSearchClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideSearchClick);
      document.removeEventListener("touchstart", handleOutsideSearchClick);
    };
  }, [searchOpen]);

  const links = [
    { href: "/blog", label: "Blog", icon: NotebookPen },
    { href: "/tuyen-dung", label: "Tuyển dụng", icon: BriefcaseBusiness },
    { href: "/doanh-nghiep", label: "Doanh nghiệp", icon: Shapes },
    { href: "/ung-ho", label: "Ủng hộ nhà phát triển", icon: BookUser },
  ];
  const accountLinks = [
    { href: "/tai-khoan", label: "Thông tin tài khoản" },
    { href: "/tai-khoan/lich-su", label: "Lịch sử đã xem" },
    { href: "/tai-khoan/yeu-thich", label: "Đã yêu thích" },
  ];

  const runSearch = (value: string) => {
    const query = value.trim();
    const href = query
      ? `/search?keyword=${encodeURIComponent(query)}`
      : "/search";
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(href);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(searchKeyword);
  };

  return (
    <AccountSidebarContext.Provider
      value={{ isAccountRoute, accountSidebarOpen, setAccountSidebarOpen }}
    >
      <div className={styles.shell}>
        <div className={styles.container}>
          <nav
            className={`${styles.nav} ${
              showNav ? styles.navVisible : styles.navHidden
            }`}
          >
            <div className={styles.navTop}>
              <div className={styles.brandWrap}>
                {isAccountRoute ? (
                  <button
                    type="button"
                    className={styles.accountSidebarButton}
                    onClick={() => setAccountSidebarOpen((prev) => !prev)}
                    aria-label={
                      accountSidebarOpen
                        ? "Đóng tab tài khoản"
                        : "Mở tab tài khoản"
                    }
                  >
                    {accountSidebarOpen ? <X size={18} /> : <Menu size={18} />}
                  </button>
                ) : null}
                <Link className={styles.brand} href="/">
                  Gốc Nhỏ
                </Link>
              </div>

              <div className={styles.mobileActions}>
                <button
                  type="button"
                  ref={mobileSearchButtonRef}
                  className={styles.mobileSearch}
                  onClick={() => {
                    setSearchOpen((prev) => !prev);
                    setMobileMenuOpen(false);
                  }}
                  aria-label={searchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"}
                >
                  {searchOpen ? <X size={17} /> : <Search size={17} />}
                </button>
                {!isAccountRoute ? (
                  <button
                    type="button"
                    className={styles.menuButton}
                    onClick={() => {
                      setMobileMenuOpen((prev) => !prev);
                      setSearchOpen(false);
                    }}
                    aria-label={
                      mobileMenuOpen
                        ? "Đóng menu điều hướng"
                        : "Mở menu điều hướng"
                    }
                  >
                    {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                  </button>
                ) : null}
                <Link
                  className={styles.mobileUser}
                  href={
                    !mounted
                      ? "/dang-nhap"
                      : session
                        ? "/tai-khoan"
                        : "/dang-nhap"
                  }
                  aria-label={
                    !mounted ? "Đăng nhập" : session ? "Tài khoản" : "Đăng nhập"
                  }
                >
                  <User size={17} />
                </Link>
              </div>
            </div>

            <div
              ref={searchPanelRef}
              className={`${styles.searchPanel} ${
                searchOpen ? styles.searchPanelOpen : ""
              }`}
            >
              <form className={styles.searchForm} onSubmit={handleSubmit}>
                <Search size={16} />
                <input
                  className={styles.searchInput}
                  placeholder="Tìm dịch vụ, doanh nghiệp, khu vực..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                />
                <button type="submit" className={styles.searchSubmit}>
                  Tìm
                </button>
              </form>
              <div className={styles.suggestions}>
                {searchSuggestions.length === 0 ? (
                  <p className={styles.suggestionEmpty}>
                    Không tìm thấy kết quả phù hợp.
                  </p>
                ) : (
                  searchSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={styles.suggestion}
                      onClick={() => runSearch(item)}
                    >
                      {item}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div
              className={`${styles.links} ${
                mobileMenuOpen ? styles.linksOpen : ""
              } ${searchOpen ? styles.linksHidden : ""}`}
            >
              <button
                type="button"
                ref={desktopSearchButtonRef}
                className={styles.searchTrigger}
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
              >
                <Search size={15} />
                <span>Tìm kiếm</span>
              </button>

              {links.map((link) => {
                const Icon = link.icon;
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    className={active ? styles.activeLink : ""}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon size={15} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              {!mounted ? null : session ? (
                <div className={styles.accountWrapper}>
                  <button
                    type="button"
                    className={styles.accountButton}
                    onClick={() => setAccountOpen((prev) => !prev)}
                  >
                    <User size={15} />
                    <span>{session.fullName}</span>
                  </button>
                  {accountOpen && (
                    <div className={styles.dropdown}>
                      {accountLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => {
                            setAccountOpen(false);
                            setMobileMenuOpen(false);
                          }}
                          className={
                            pathname?.startsWith(item.href)
                              ? styles.dropdownActive
                              : ""
                          }
                        >
                          {item.label}
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          clearClientSession();
                          setSession(null);
                          setAccountOpen(false);
                          setMobileMenuOpen(false);
                          router.replace("/dang-nhap");
                        }}
                      >
                        Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/dang-nhap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={15} />
                  <span>Đăng nhập</span>
                </Link>
              )}
            </div>
          </nav>

          {children}

          <footer className={styles.footer}>
            <div className={styles.footerTop}>
              <Link className={styles.footerBrand} href="/">
                {footerData.brandName}
              </Link>
              <p>{footerData.tagline}</p>
            </div>

            <div className={styles.footerGrid}>
              <section>
                <h3>Liên kết nhanh</h3>
                <div className={styles.footerLinks}>
                  {footerData.quickLinks.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </section>

              <section>
                <h3>Hỗ trợ</h3>
                <div className={styles.footerLinks}>
                  {footerData.supportLinks.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </section>

              <section>
                <h3>Liên hệ</h3>
                <ul className={styles.contactList}>
                  {footerData.contacts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className={styles.footerBottom}>
              <span>
                © {new Date().getFullYear()} {footerData.brandName}.
              </span>
              <span>Tất cả quyền được bảo lưu.</span>
            </div>
          </footer>
        </div>
      </div>
    </AccountSidebarContext.Provider>
  );
}
