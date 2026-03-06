"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthField } from "./auth-field";
import { AuthShell } from "./auth-shell";
import styles from "../styles/auth-shell.module.css";
import { authService } from "@/services";
import { setClientSession } from "../session/session-storage";

export function LoginForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const identity = String(formData.get("identity") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    setError("");
    setIsSubmitting(true);

    try {
      const res = await authService.login({ identity, password });
      setClientSession({
        id: res.user.id,
        fullName: res.user.fullName,
        email: res.user.email,
        role: res.user.role,
      });

      router.replace(res.user.role === "business" ? "/" : "/");
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Đăng nhập thất bại.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Đăng nhập Góc Nhỏ"
      description="Chào mừng bạn quay lại. Đăng nhập để tiếp tục."
      submitText={isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
      footerText="Bạn chưa có tài khoản?"
      footerLinkText="Tạo tài khoản"
      footerHref="/dang-ky"
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
    >
      <AuthField
        id="login-identity"
        name="identity"
        label="Email hoặc số điện thoại"
        type="text"
        placeholder="tenban@example.com"
      />
      <AuthField
        id="login-password"
        name="password"
        label="Mật khẩu"
        type="password"
        placeholder="Nhập mật khẩu"
      />

      <p className={styles.helpLink}>
        Tài khoản test user: user@travinh.vn / 123456
      </p>
      <p className={styles.helpLink}>
        Tài khoản test business: business@travinh.vn / 123456
      </p>
      {error ? <p className={styles.helpLink}>{error}</p> : null}

      <Link className={styles.helpLink} href="/dang-ky">
        Đăng ký doanh nghiệp
      </Link>
    </AuthShell>
  );
}
