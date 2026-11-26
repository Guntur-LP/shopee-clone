"use client";

import Link from "next/link";
import { Button, IconCart } from "@/components/ui";
import { CartItemRow } from "@/components/common";
import styles from "./CartList.module.css";

export default function CartList({
  items = [],
  busyProductId = null,
  onIncrement,
  onDecrement,
  onRemove,
}) {
  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>
          <IconCart size={32} />
        </span>
        <h2 className={styles.emptyTitle}>Keranjang belanja Anda masih kosong</h2>
        <p className={styles.emptyDesc}>
          Jelajahi produk pilihan di beranda dan masukkan barang yang Anda
          butuhkan.
        </p>
        <Link href="/dashboard">
          <Button>Belanja Sekarang</Button>
        </Link>
      </div>
    );
  }

  return (
    <section className={styles.list} aria-label="Daftar produk di keranjang">
      <div className={styles.tableHead} aria-hidden="true">
        <span>Produk</span>
        <span>Kuantitas &amp; Subtotal</span>
      </div>
      {items.map((item) => (
        <CartItemRow
          key={item.productId}
          item={item}
          busy={busyProductId === item.productId}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
}
