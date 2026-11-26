"use client";

import { Badge, Button, IconRefresh, IconSparkles } from "@/components/ui";
import { ProductCard } from "@/components/common";
import styles from "./RecommendedSection.module.css";

export default function RecommendedSection({ products = [], onShuffle }) {
  return (
    <section
      id="recommended-heading"
      className={styles.section}
      aria-labelledby="recommended-title"
    >
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.iconWrap}>
            <IconSparkles size={17} />
          </span>
          <h2 id="recommended-title" className={styles.title}>
            Rekomendasi Produk
          </h2>
          <Badge variant="brand">
            Top {Math.min(10, products.length || 10)}
          </Badge>
        </div>

        {onShuffle && products.length > 1 && (
          <Button variant="secondary" size="sm" onClick={onShuffle}>
            <IconRefresh size={15} />
            Acak Ulang
          </Button>
        )}
      </div>

      {products.length === 0 ? (
        <div className={styles.empty}>
          Belum ada produk rekomendasi. Tunggu seller menambahkan produk.
        </div>
      ) : (
        <div className={styles.rail} role="list" aria-label="Daftar 10 produk rekomendasi">
          {products.map((product) => (
            <div key={product.id} className={styles.railItem} role="listitem">
              <ProductCard product={product} featured />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
