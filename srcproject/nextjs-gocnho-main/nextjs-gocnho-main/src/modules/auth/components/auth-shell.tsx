"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LoadingSpinner } from "./loading-spinner";
import styles from "../styles/auth-shell.module.css";

type AuthShellProps = {
  title: string;
  description: string;
  submitText: string;
  footerText: string;
  footerLinkText: string;
  footerHref: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  isSubmitting?: boolean;
  children: React.ReactNode;
};

export function AuthShell({
  title,
  description,
  submitText,
  footerText,
  footerLinkText,
  footerHref,
  onSubmit,
  isSubmitting = false,
  children,
}: AuthShellProps) {
  const [isAndroid] = useState(() => {
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent || navigator.vendor || "";
    return /android/i.test(ua);
  });
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const keyboardOpenRef = useRef(false);

  useEffect(() => {
    keyboardOpenRef.current = isKeyboardOpen;
  }, [isKeyboardOpen]);

  useEffect(() => {
    if (!isAndroid) return;
    const panel = panelRef.current;
    if (!panel) return;

    const isFormControl = (
      el: Element | null,
    ): el is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      el instanceof HTMLInputElement ||
      el instanceof HTMLTextAreaElement ||
      el instanceof HTMLSelectElement;

    const onFocusIn = (event: FocusEvent) => {
      const focusedElement = event.target as Element | null;
      if (!isFormControl(focusedElement)) return;
      const shouldScroll = !keyboardOpenRef.current;
      if (!keyboardOpenRef.current) {
        setIsKeyboardOpen(true);
      }

      window.setTimeout(() => {
        if (!shouldScroll) return;
        if (!panel.contains(focusedElement)) return;
        const extraOffset = Math.max(
          Math.round(window.innerHeight * 0.35),
          220,
        );
        window.scrollBy({ top: extraOffset, behavior: "auto" });
      }, 180);
    };

    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        if (!isFormControl(active) || !panel.contains(active)) {
          setIsKeyboardOpen(false);
        }
      }, 0);
    };

    panel.addEventListener("focusin", onFocusIn);
    panel.addEventListener("focusout", onFocusOut);

    return () => {
      panel.removeEventListener("focusin", onFocusIn);
      panel.removeEventListener("focusout", onFocusOut);
    };
  }, [isAndroid]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.brandMark}>GN</div>
        <p className={styles.badge}>Mạng xã hội của riêng bạn</p>
        <h1 className={styles.heading}>
          Khám phá điều
          <br />
          bạn thật sự yêu.
        </h1>
        <p className={styles.subHeading}>
          Góc Nhỏ giúp bạn kết nối với con người, ý tưởng và khoảnh khắc quan
          trọng.
        </p>
        <div className={styles.visual}>
          <div className={styles.cardLarge} />
          <div className={styles.cardMedium} />
          <div className={styles.cardSmall} />
          <span className={styles.floatIcon}>💙</span>
          <span className={styles.floatHeart}>❤</span>
        </div>
      </section>

      <section
        ref={panelRef}
        className={`${styles.panel} ${isAndroid ? styles.panelAndroid : ""} ${
          isAndroid && isKeyboardOpen ? styles.panelAndroidKeyboardOpen : ""
        }`.trim()}
      >
        <div className={styles.formWrap}>
          <header className={styles.formHeader}>
            <h2>{title}</h2>
            <p>{description}</p>
          </header>

          <form className={styles.form} action="#" onSubmit={onSubmit}>
            {children}
            <button
              className={styles.primaryButton}
              type="submit"
              disabled={isSubmitting}
            >
              <span className={styles.buttonContent}>
                {isSubmitting ? <LoadingSpinner className={styles.buttonSpinner} /> : null}
                {submitText}
              </span>
            </button>
          </form>

          <p className={styles.footerText}>
            {footerText}{" "}
            <Link className={styles.footerLink} href={footerHref}>
              {footerLinkText}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
