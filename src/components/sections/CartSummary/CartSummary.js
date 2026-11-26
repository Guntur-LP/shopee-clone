"use client";

import { Button, IconAlertTriangle, PriceText } from "@/components/ui";
import styles from "./CartSummary.module.css";

export default function CartSummary({
  totalQuantity = 0,
  grandTotal = 0,
  isEligible = false,
  hasItems = false,
  purchasing = false,
  onPurchase,
}) {
  if (!hasItems) return null;

  return (
    <section className={styles.bar} aria-label="Ringkasan belanja">
      <div className={styles.left}>
        {!isEligible ? (
          <p className={styles.warning} role="alert">
            <IconAlertTriangle size={18} className={styles.warnIcon} />
            <span>
              Beberapa produk tidak memenuhi syarat pembelian (stok kurang atau
              produk dihapus). Sesuaikan atau hapus produk yang disorot terlebih
              dahulu.
            </span>
          </p>
        ) : (
          <p className={styles.readyText}>
            Semua produk siap dibeli. Stok akan langsung diamankan saat
            checkout.
          </p>
        )}
      </div>

      <div className={styles.right}>
        <div className={styles.totalGroup}>
          <span className={`${styles.totalLabel} tabular-nums`}>
            Total ({totalQuantity} produk):
          </span>
          <PriceText amount={grandTotal} size="lg" />
        </div>

        <Button
          disabled={!isEligible || purchasing}
          isLoading={purchasing}
          onClick={onPurchase}
        >
          Beli Sekarang
        </Button>
      </div>
    </section>
  );
}
