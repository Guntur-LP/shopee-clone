"use client";

import Link from "next/link";
import { Badge, PriceText, ProductImage } from "@/components/ui";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, featured = false }) {
  const stockNum = Number(product.stock) || 0;
  const isOutOfStock = stockNum <= 0;
  const isLowStock = stockNum > 0 && stockNum <= 5;

  return (
    <Link href={`/products/${product.id}`} className={styles.card}>
      <div className={styles.media}>
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          zoomable
        />

        {isOutOfStock ? (
          <div className={styles.topLeftTag}>
            <span className={styles.soldOutTag}>Stok Habis</span>
          </div>
        ) : featured ? (
          <div className={styles.topLeftTag}>
            <span className={styles.starTag}>Pilihan</span>
          </div>
        ) : null}

        {product.category && (
          <div className={styles.bottomRightTag}>
            <span className={styles.catTag}>{product.category}</span>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.metaRow}>
          {isLowStock ? (
            <Badge variant="warning">Sisa {stockNum} lagi</Badge>
          ) : (
            <span className={`${styles.stockPill} tabular-nums`}>
              {isOutOfStock ? "Stok 0" : `Stok ${stockNum}`}
            </span>
          )}
        </div>

        <div className={styles.footer}>
          <PriceText amount={product.price} size="md" className={styles.price} />
        </div>
      </div>

      <div className={styles.hoverBar} aria-hidden="true">
        Lihat Produk
      </div>
    </Link>
  );
}
