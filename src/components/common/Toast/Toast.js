"use client";

import styles from "./Toast.module.css";

export default function Toast({ message, type = "success", onClose }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[styles.toast, styles[type] || styles.success].join(" ")}
    >
      <span className={styles.text}>{message}</span>
      {onClose && (
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Tutup notifikasi"
        >
          ×
        </button>
      )}
    </div>
  );
}
