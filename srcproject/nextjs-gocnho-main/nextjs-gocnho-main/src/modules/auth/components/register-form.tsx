"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthField } from "./auth-field";
import { AuthShell } from "./auth-shell";
import styles from "../styles/auth-shell.module.css";
import { authService } from "@/services";
import { setClientSession } from "../session/session-storage";

export function RegisterForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    setError("");
    setIsSubmitting(true);

    try {
      const res = await authService.register({ fullName, email, password });
      setClientSession({
        id: res.user.id,
        fullName: res.user.fullName,
        email: res.user.email,
        role: res.user.role,
      });
      router.replace("/tai-khoan");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Đăng ký thất bại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Tạo tài khoản Góc Nhỏ"
      description="Tham gia ngay và kết nối với những người bạn thân thiết."
      submitText={isSubmitting ? "Đang đăng ký..." : "Tạo tài khoản"}
      footerText="Bạn đã có tài khoản?"
      footerLinkText="Đăng nhập"
      footerHref="/dang-nhap"
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
    >
      <AuthField
        id="register-name"
        name="fullName"
        label="Họ và tên"
        type="text"
        placeholder="Nguyễn Văn A"
      />
      <AuthField
        id="register-email"
        name="email"
        label="Email"
        type="email"
        placeholder="tenban@example.com"
      />
      <AuthField
        id="register-password"
        name="password"
        label="Mật khẩu"
        type="password"
        placeholder="Tối thiểu 8 ký tự"
      />
      {error ? <p className={styles.helpLink}>{error}</p> : null}
    </AuthShell>
  );
}
