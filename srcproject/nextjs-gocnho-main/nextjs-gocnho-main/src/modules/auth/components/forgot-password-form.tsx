"use client";

import { useEffect, useState } from "react";
import { AuthField } from "./auth-field";
import { AuthShell } from "./auth-shell";
import styles from "../styles/auth-shell.module.css";

const MOCK_REGISTERED_EMAILS = [
  "phuc@gmail.com",
  "admin@gocnho.vn",
  "demo@example.com",
];

type ForgotStep = "verify" | "otp" | "reset" | "done";

const OTP_LENGTH = 6;

function createCaptchaPair() {
  const left = Math.floor(Math.random() * 8) + 1;
  const right = Math.floor(Math.random() * 8) + 1;
  return { left, right, answer: left + right };
}

function createOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function ForgotPasswordForm() {
  const [step, setStep] = useState<ForgotStep>("verify");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [requestedEmail, setRequestedEmail] = useState("");
  const [mockOtp, setMockOtp] = useState("");
  const [captcha, setCaptcha] = useState(createCaptchaPair());
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setResendCooldown((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    const formData = new FormData(event.currentTarget);

    if (step === "verify") {
      const email = String(formData.get("email") ?? "").trim().toLowerCase();
      const captchaValue = String(formData.get("captcha") ?? "").trim();

      if (!email) {
        setError("Vui lòng nhập email.");
        return;
      }

      if (!captchaValue) {
        setError("Vui lòng nhập kết quả captcha.");
        return;
      }

      if (Number(captchaValue) !== captcha.answer) {
        setError("Captcha chưa đúng, vui lòng thử lại.");
        setCaptcha(createCaptchaPair());
        return;
      }

      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 900));

      const isRegistered = MOCK_REGISTERED_EMAILS.includes(email);
      if (!isRegistered) {
        setError("Email này chưa đăng ký trong dữ liệu mock.");
        setCaptcha(createCaptchaPair());
        setIsSubmitting(false);
        return;
      }

      const newOtp = createOtpCode();
      setRequestedEmail(email);
      setMockOtp(newOtp);
      setStep("otp");
      setResendCooldown(30);
      setSuccessMessage(
        `Đã gửi OTP tới ${email}. (Mock OTP: ${newOtp})`
      );
      setIsSubmitting(false);
      return;
    }

    if (step === "otp") {
      const otp = String(formData.get("otp") ?? "").trim();

      if (!/^\d+$/.test(otp)) {
        setError("OTP chỉ gồm chữ số.");
        return;
      }

      if (otp.length !== OTP_LENGTH) {
        setError(`OTP phải gồm đúng ${OTP_LENGTH} số.`);
        return;
      }

      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 700));

      if (otp !== mockOtp) {
        setError("OTP không đúng. Vui lòng kiểm tra lại.");
        setIsSubmitting(false);
        return;
      }

      setStep("reset");
      setSuccessMessage("Xác minh OTP thành công. Vui lòng nhập mật khẩu mới.");
      setIsSubmitting(false);
      return;
    }

    if (step === "reset") {
      const newPassword = String(formData.get("newPassword") ?? "").trim();
      const confirmPassword = String(formData.get("confirmPassword") ?? "").trim();

      if (!newPassword) {
        setError("Vui lòng nhập mật khẩu mới.");
        return;
      }

      if (newPassword.length < 8) {
        setError("Mật khẩu mới phải có ít nhất 8 ký tự.");
        return;
      }

      if (newPassword !== confirmPassword) {
        setError("Mật khẩu nhập lại chưa khớp.");
        return;
      }

      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 700));

      setStep("done");
      setSuccessMessage(
        "Đặt lại mật khẩu thành công (mock). Bạn có thể đăng nhập với mật khẩu mới."
      );
      setIsSubmitting(false);
    }
  };

  const resendOtp = async () => {
    if (!requestedEmail || step !== "otp" || isSubmitting || resendCooldown > 0) {
      return;
    }
    setError("");
    setSuccessMessage("");
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    const newOtp = createOtpCode();
    setMockOtp(newOtp);
    setResendCooldown(30);
    setSuccessMessage(`Đã gửi lại OTP. (Mock OTP mới: ${newOtp})`);
    setIsSubmitting(false);
  };

  const submitText =
    step === "verify"
      ? isSubmitting
        ? "Đang gửi OTP..."
        : "Gửi mã OTP"
      : step === "otp"
        ? isSubmitting
          ? "Đang xác minh..."
          : "Xác minh OTP"
        : step === "reset"
          ? isSubmitting
            ? "Đang cập nhật..."
            : "Đặt lại mật khẩu"
        : "Hoàn tất";

  return (
    <AuthShell
      title="Quên mật khẩu"
      description="Xác minh email, nhập OTP, sau đó đặt lại mật khẩu mới."
      submitText={submitText}
      footerText="Đã nhớ mật khẩu?"
      footerLinkText="Quay lại đăng nhập"
      footerHref="/auth/login"
      onSubmit={onSubmit}
      isSubmitting={isSubmitting || step === "done"}
    >
      <ol className={styles.otpTimeline}>
        <li
          className={`${styles.timelineItem} ${
            step === "verify" ? styles.timelineItemActive : styles.timelineItemDone
          }`.trim()}
        >
          <span className={styles.timelineDot}>1</span>
          <span>Xác minh email + captcha</span>
        </li>
        <li
          className={`${styles.timelineItem} ${
            step === "otp"
              ? styles.timelineItemActive
              : step === "reset" || step === "done"
                ? styles.timelineItemDone
                : ""
          }`.trim()}
        >
          <span className={styles.timelineDot}>2</span>
          <span>Nhập OTP</span>
        </li>
        <li
          className={`${styles.timelineItem} ${
            step === "reset"
              ? styles.timelineItemActive
              : step === "done"
                ? styles.timelineItemDone
                : ""
          }`.trim()}
        >
          <span className={styles.timelineDot}>3</span>
          <span>Đặt mật khẩu mới</span>
        </li>
        <li
          className={`${styles.timelineItem} ${
            step === "done" ? styles.timelineItemDone : ""
          }`.trim()}
        >
          <span className={styles.timelineDot}>4</span>
          <span>Hoàn tất</span>
        </li>
      </ol>

      {step === "verify" ? (
        <>
          <AuthField
            id="forgot-password-email"
            name="email"
            label="Email"
            type="email"
            placeholder="tenban@example.com"
          />
          <AuthField
            id="forgot-password-captcha"
            name="captcha"
            label={`Captcha: ${captcha.left} + ${captcha.right} = ?`}
            type="text"
            placeholder="Nhập kết quả"
          />
          <p className={styles.helpLink}>
            Mock email dùng thử: phuc@gmail.com, admin@gocnho.vn, demo@example.com
          </p>
        </>
      ) : null}

      {step === "otp" ? (
        <>
          <p className={styles.helpLink}>Email đang xác minh: {requestedEmail}</p>
          <AuthField
            id="forgot-password-otp"
            name="otp"
            label={`Mã OTP (${OTP_LENGTH} số)`}
            type="text"
            placeholder="Nhập mã OTP"
          />
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={resendOtp}
            disabled={isSubmitting || resendCooldown > 0}
          >
            {resendCooldown > 0
              ? `Gửi lại OTP sau ${resendCooldown}s`
              : "Gửi lại OTP"}
          </button>
        </>
      ) : null}

      {step === "reset" ? (
        <>
          <p className={styles.helpLink}>Tài khoản: {requestedEmail}</p>
          <AuthField
            id="forgot-password-new-password"
            name="newPassword"
            label="Mật khẩu mới"
            type="password"
            placeholder="Ít nhất 8 ký tự"
          />
          <AuthField
            id="forgot-password-confirm-password"
            name="confirmPassword"
            label="Nhập lại mật khẩu mới"
            type="password"
            placeholder="Nhập lại mật khẩu mới"
          />
        </>
      ) : null}

      {error ? <p className={styles.errorMessage}>{error}</p> : null}
      {successMessage ? <p className={styles.successMessage}>{successMessage}</p> : null}
    </AuthShell>
  );
}
