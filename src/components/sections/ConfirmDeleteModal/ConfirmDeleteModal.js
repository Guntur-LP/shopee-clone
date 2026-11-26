"use client";

import { Button } from "@/components/ui";
import styles from "./ConfirmDeleteModal.module.css";

export default function ConfirmDeleteModal({
  isOpen = false,
  count = 0,
  isDeleting = false,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div className={styles.modal}>
        <h2 id="confirm-delete-title" className={styles.title}>
          Konfirmasi Hapus Produk
        </h2>
        <p className={styles.message}>
          Apakah Anda yakin ingin menghapus{" "}
          <strong>{count} produk terpilih</strong>? Tindakan ini tidak dapat
          dibatalkan.
        </p>
        <div className={styles.actions}>
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            isLoading={isDeleting}
          >
            Hapus Produk
          </Button>
        </div>
      </div>
    </div>
  );
}
