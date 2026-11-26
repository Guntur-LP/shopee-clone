"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CustomerTemplate } from "@/components/layouts";
import { Button, Spinner } from "@/components/ui";
import { Toast } from "@/components/common";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import ProductDetailInfo from "@/components/sections/ProductDetailInfo/ProductDetailInfo";
import { useAuth } from "@/hooks/useAuth";
import { getProductById } from "@/services/productService";
import { addProductToCart, getCartItem } from "@/services/cartService";
import styles from "./page.module.css";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const { user, role, cartCount, refreshCartCount, logout } = useAuth();

  const [product, setProduct] = useState(null);
  const [existingQty, setExistingQty] = useState(0);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadDetail() {
      if (!user?.uid || !productId) return;
      setLoading(true);
      try {
        const [prodData, cartItem] = await Promise.all([
          getProductById(productId),
          getCartItem(user.uid, productId),
        ]);
        if (!active) return;
        setProduct(prodData);
        setExistingQty(cartItem ? Number(cartItem.quantity) || 0 : 0);
      } catch (err) {
        if (!active) return;
        setToast({
          type: "error",
          message: err.message || "Gagal memuat detail produk.",
        });
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDetail();
    return () => {
      active = false;
    };
  }, [user?.uid, productId]);

  async function handleAddToCart(quantity) {
    const updated = await addProductToCart(
      user.uid,
      product.id,
      quantity,
      product.stock
    );
    setExistingQty(updated ? updated.quantity : 0);
    await refreshCartCount(user.uid, role);
    setToast({
      type: "success",
      message: `${quantity} item "${product.name}" berhasil ditambahkan ke keranjang.`,
    });
  }

  return (
    <RouteGuard>
      <CustomerTemplate
        userEmail={user?.email || ""}
        cartCount={cartCount}
        onLogout={logout}
      >
        <div className={styles.stack}>
          {toast && (
            <Toast
              type={toast.type}
              message={toast.message}
              onClose={() => setToast(null)}
            />
          )}

          {loading ? (
            <div className={styles.loadingWrap}>
              <Spinner size="lg" label="Memuat detail produk..." />
            </div>
          ) : !product ? (
            <div className={styles.notFound}>
              <h1 className={styles.notFoundTitle}>Produk tidak ditemukan</h1>
              <p className={styles.notFoundDesc}>
                Produk yang Anda cari mungkin sudah dihapus oleh penjual atau
                tautannya tidak valid.
              </p>
              <Link href="/dashboard">
                <Button>Kembali ke Beranda</Button>
              </Link>
            </div>
          ) : (
            <ProductDetailInfo
              product={product}
              existingQtyInCart={existingQty}
              onAddToCart={handleAddToCart}
            />
          )}
        </div>
      </CustomerTemplate>
    </RouteGuard>
  );
}
