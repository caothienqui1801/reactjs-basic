"use client";

import { LoaderCircle } from "lucide-react";
import styles from "../styles/auth-shell.module.css";

type LoadingSpinnerProps = {
  size?: number;
  className?: string;
};

export function LoadingSpinner({
  size = 16,
  className = "",
}: LoadingSpinnerProps) {
  return (
    <LoaderCircle
      className={`${styles.loadingSpinner} ${className}`.trim()}
      size={size}
      aria-hidden="true"
    />
  );
}
