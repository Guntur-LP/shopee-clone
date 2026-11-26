"use client";

import styles from "./Select.module.css";

export default function Select({
  hasError = false,
  className = "",
  children,
  ...props
}) {
  return (
    <select
      className={[styles.select, hasError ? styles.error : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-invalid={hasError || undefined}
      {...props}
    >
      {children}
    </select>
  );
}
