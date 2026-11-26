"use client";

import Link from "next/link";
import {
  Badge,
  IconShieldCheck,
  IconTag,
  IconTruck,
  PriceText,
  ProductImage,
} from "@/components/ui";
import AddToCartForm from "@/components/sections/AddToCartForm/AddToCartForm";
import styles from "./ProductDetailInfo.module.css";

export default function ProductDetailInfo({
  product,
  existingQtyInCart = 0,
  onAddToCart,
}) {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/dashboard" className={styles.backLink}>
          ← Kembali ke Beranda
        </Link>
        <span className={styles.sep} aria-hidden="true">/</span>
        <span className={styles.crumbCat}>{product.category}</span>
        <span className={styles.sep} aria-hidden="true">/</span>
        <span className={styles.crumbCurrent}>{product.name}</span>
      </nav>

      <section className={styles.mainCard} aria-label="Informasi produk">
        <div className={styles.imageCol}>
          <div className={styles.imageBox}>
            <ProductImage src={product.imageUrl} alt={product.name} />
          </div>
        </div>

        <div className={styles.infoCol}>
          <div className={styles.badges}>
            <Badge variant="brand">Produk Pilihan</Badge>
            <Badge variant="neutral">{product.category}</Badge>
            {Number(product.stock) > 0 ? (
              <Badge variant="success">Stok Tersedia: {product.stock}</Badge>
            ) : (
              <Badge variant="danger">Stok Habis</Badge>
            )}
          </div>

          <h1 className={styles.title}>{product.name}</h1>

          <div className={styles.priceBand}>
            <span className={styles.priceLabel}>Harga Satuan</span>
            <PriceText amount={product.price} size="lg" />
          </div>

          <div className={styles.highlights}>
            <div className={styles.highlightRow}>
              <span className={styles.highlightKey}>
                <IconTag size={15} />
                Kategori
              </span>
              <span className={styles.highlightVal}>{product.category}</span>
            </div>
            <div className={styles.highlightRow}>
              <span className={styles.highlightKey}>
                <IconShieldCheck size={15} />
                Jaminan
              </span>
              <span className={styles.highlightVal}>
                Stok divalidasi real-time saat checkout
              </span>
            </div>
            <div className={styles.highlightRow}>
              <span className={styles.highlightKey}>
                <IconTruck size={15} />
                Pengiriman
              </span>
              <span className={styles.highlightVal}>
                Diproses langsung oleh penjual terdaftar
              </span>
            </div>
          </div>

          <AddToCartForm
            stock={product.stock}
            existingQtyInCart={existingQtyInCart}
            onAddToCart={onAddToCart}
          />
        </div>
      </section>

      <section className={styles.descCard} aria-labelledby="desc-heading">
        <div className={styles.descBanner}>
          <h2 id="desc-heading" className={styles.descTitle}>
            Deskripsi Produk
          </h2>
        </div>
        <div className={styles.descBody}>
          <p className={styles.descText}>{product.description}</p>
        </div>
      </section>
    </div>
  );
}
