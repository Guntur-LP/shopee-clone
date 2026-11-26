"use client";

import styles from "./Input.module.css";

export default function Input({ hasError = false, className = "", ...props }) {
  return (
    <input
      className={[styles.input, hasError ? styles.error : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}
