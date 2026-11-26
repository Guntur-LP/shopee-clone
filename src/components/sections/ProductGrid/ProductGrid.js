"use client";

import { ProductCard } from "@/components/common";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({
  products = [],
  featured = false,
  emptyMessage = "Belum ada produk tersedia saat ini.",
}) {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} featured={featured} />
      ))}
    </div>
  );
}
