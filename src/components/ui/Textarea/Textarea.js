"use client";

import styles from "./Textarea.module.css";

export default function Textarea({ hasError = false, className = "", ...props }) {
  return (
    <textarea
      className={[styles.textarea, hasError ? styles.error : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}
