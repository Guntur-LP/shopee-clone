"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CustomerTemplate } from "@/components/layouts";
import {
  Button,
  IconCategory,
  IconSparkles,
  IconTag,
  Spinner,
} from "@/components/ui";
import { Toast } from "@/components/common";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import RecommendedSection from "@/components/sections/RecommendedSection/RecommendedSection";
import ProductGrid from "@/components/sections/ProductGrid/ProductGrid";
import { useAuth } from "@/hooks/useAuth";
import { getAllProducts } from "@/services/productService";
import { getRandomRecommendedProducts } from "@/lib/productUtils";
import { formatCurrency } from "@/lib/formatCurrency";
import { PRODUCT_CATEGORIES, RECOMMENDED_COUNT } from "@/constants";
import styles from "./page.module.css";

export default function CustomerDashboardPage() {
  const { user, cartCount, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [featuredPick, setFeaturedPick] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const uid = user?.uid;

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      if (!uid) return;
      try {
        const list = await getAllProducts();
        if (!active) return;
        setProducts(list);
        const topTen = getRandomRecommendedProducts(list, RECOMMENDED_COUNT);
        setRecommended(topTen);
        if (topTen.length > 0) {
          setFeaturedPick(topTen[0]);
        }
        if (typeof window !== "undefined") {
          const initialQ = new URLSearchParams(window.location.search).get("q");
          if (initialQ) setSearchQuery(initialQ);
        }
      } catch (err) {
        if (!active) return;
        setError(err.message || "Gagal memuat daftar produk.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCatalog();
    return () => {
      active = false;
    };
  }, [uid]);

  const inStockCount = useMemo(
    () => products.filter((item) => Number(item.stock) > 0).length,
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) {
        return false;
      }
      if (q && !String(item.name || "").toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  function handleShuffleRecommended() {
    const nextTen = getRandomRecommendedProducts(products, RECOMMENDED_COUNT);
    setRecommended(nextTen);
    if (nextTen.length > 0) {
      setFeaturedPick(nextTen[0]);
    }
  }

  return (
    <RouteGuard>
      <CustomerTemplate
        userEmail={user?.email || ""}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onLogout={logout}
      >
        <div className={styles.stack}>
          {/* Shopee 2:1 Hero Banner Grid with non-redundant live catalog data */}
          <section className={styles.heroGrid} aria-label="Sorotan belanja">
            <div className={styles.mainBanner}>
              <div className={styles.bannerContent}>
                <span className={styles.bannerPill}>
                  <IconSparkles size={14} />
                  Katalog Real-Time
                </span>
                <h1 className={styles.bannerTitle}>
                  Temukan Produk Pilihan Terbaik Hari Ini
                </h1>
                <p className={styles.bannerDesc}>
                  Jelajahi koleksi langsung dari para seller dengan harga
                  transparan dan stok yang selalu diperbarui otomatis.
                </p>
                <div className={styles.bannerActions}>
                  <a href="#all-products-heading" className={styles.bannerCta}>
                    Jelajahi Semua Produk
                  </a>
                </div>
              </div>
              <div className={styles.bannerVisual} aria-hidden="true">
                <div className={styles.statBubble}>
                  <span className={`${styles.statBig} tabular-nums`}>
                    {inStockCount}
                  </span>
                  <span className={styles.statLabel}>Siap Beli</span>
                </div>
              </div>
            </div>

            <div className={styles.sideBanners}>
              {featuredPick ? (
                <Link
                  href={`/products/${featuredPick.id}`}
                  className={styles.sideCardOrange}
                >
                  <span className={styles.sideIcon}>
                    <IconSparkles size={20} />
                  </span>
                  <div className={styles.sideTextWrap}>
                    <p className={styles.sideEyebrow}>Rekomendasi Produk</p>
                    <p className={styles.sideTitle}>{featuredPick.name}</p>
                    <p className={`${styles.sideDesc} tabular-nums`}>
                      {formatCurrency(featuredPick.price)} • Stok{" "}
                      {featuredPick.stock}
                    </p>
                  </div>
                </Link>
              ) : (
                <a href="#all-products-heading" className={styles.sideCardOrange}>
                  <span className={styles.sideIcon}>
                    <IconSparkles size={20} />
                  </span>
                  <div className={styles.sideTextWrap}>
                    <p className={styles.sideTitle}>Rekomendasi Produk</p>
                    <p className={styles.sideDesc}>
                      Temukan produk pilihan terbaru yang ditambahkan seller.
                    </p>
                  </div>
                </a>
              )}

              <a href="#all-products-heading" className={styles.sideCardLight}>
                <span className={styles.sideIconBrand}>
                  <IconTag size={20} />
                </span>
                <div className={styles.sideTextWrap}>
                  <p className={styles.sideTitleDark}>Voucher &amp; Diskon</p>
                  <p className={styles.sideDescDark}>
                    Nikmati penawaran spesial dan harga hemat untuk produk
                    pilihan hari ini.
                  </p>
                </div>
              </a>
            </div>
          </section>

          {/* Shopee-style Category Strip */}
          <section
            id="category-section"
            className={styles.categoryCard}
            aria-label="Kategori produk"
          >
            <div className={styles.categoryHeader}>
              <h2 className={styles.categoryHeading}>Kategori</h2>
              {(selectedCategory !== "ALL" || searchQuery) && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSelectedCategory("ALL");
                    setSearchQuery("");
                  }}
                >
                  Reset Filter
                </Button>
              )}
            </div>

            <div className={styles.categoryGrid}>
              <button
                type="button"
                className={[
                  styles.categoryTile,
                  selectedCategory === "ALL" ? styles.categoryActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setSelectedCategory("ALL")}
              >
                <span className={styles.categoryIconCircle}>
                  <IconSparkles size={19} />
                </span>
                <span className={styles.categoryName}>Semua</span>
              </button>

              {PRODUCT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={[
                    styles.categoryTile,
                    selectedCategory === category ? styles.categoryActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span className={styles.categoryIconCircle}>
                    <IconCategory category={category} size={19} />
                  </span>
                  <span className={styles.categoryName}>{category}</span>
                </button>
              ))}
            </div>
          </section>

          {error && (
            <Toast type="error" message={error} onClose={() => setError("")} />
          )}

          {loading ? (
            <div className={styles.loadingWrap}>
              <Spinner size="lg" label="Memuat produk..." />
            </div>
          ) : (
            <>
              <RecommendedSection
                products={recommended}
                onShuffle={handleShuffleRecommended}
              />

              <section
                className={styles.section}
                aria-labelledby="all-products-heading"
              >
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionTitleGroup}>
                    <h2 id="all-products-heading" className={styles.sectionTitle}>
                      {selectedCategory === "ALL"
                        ? "Semua Produk"
                        : selectedCategory}
                    </h2>
                    {searchQuery && (
                      <span className={styles.searchPill}>
                        &ldquo;{searchQuery}&rdquo;
                      </span>
                    )}
                  </div>
                  <span className={`${styles.count} tabular-nums`}>
                    {filteredProducts.length} produk
                  </span>
                </div>
                <ProductGrid
                  products={filteredProducts}
                  emptyMessage="Tidak ada produk yang cocok dengan filter atau pencarian saat ini."
                />
              </section>
            </>
          )}
        </div>
      </CustomerTemplate>
    </RouteGuard>
  );
}
