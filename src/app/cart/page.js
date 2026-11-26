"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CustomerTemplate } from "@/components/layouts";
import { Spinner } from "@/components/ui";
import { Toast } from "@/components/common";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import CartList from "@/components/sections/CartList/CartList";
import CartSummary from "@/components/sections/CartSummary/CartSummary";
import { useAuth } from "@/hooks/useAuth";
import {
  getCartItems,
  removeCartItem,
  setCartItemQuantity,
} from "@/services/cartService";
import { getProductsByIds } from "@/services/productService";
import { checkoutCart } from "@/services/orderService";
import {
  calculateCartTotals,
  enrichCartItems,
  getNextCartQuantity,
  isCartEligibleForPurchase,
} from "@/lib/cartUtils";
import styles from "./page.module.css";

export default function CartPage() {
  const router = useRouter();
  const { user, role, cartCount, refreshCartCount, logout } = useAuth();

  const [rawItems, setRawItems] = useState([]);
  const [productsMap, setProductsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [busyProductId, setBusyProductId] = useState(null);
  const [purchasing, setPurchasing] = useState(false);
  const [toast, setToast] = useState(null);

  const uid = user?.uid;

  const reloadCart = useCallback(async () => {
    if (!uid) return;
    setLoading(true);
    try {
      const items = await getCartItems(uid);
      const map = await getProductsByIds(items.map((item) => item.productId));
      setRawItems(items);
      setProductsMap(map);
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Gagal memuat keranjang belanja.",
      });
    } finally {
      setLoading(false);
    }
  }, [uid]);

  useEffect(() => {
    let active = true;
    async function fetchInitialCart() {
      if (!uid) return;
      try {
        const items = await getCartItems(uid);
        const map = await getProductsByIds(items.map((item) => item.productId));
        if (!active) return;
        setRawItems(items);
        setProductsMap(map);
      } catch (err) {
        if (!active) return;
        setToast({
          type: "error",
          message: err.message || "Gagal memuat keranjang belanja.",
        });
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchInitialCart();
    return () => {
      active = false;
    };
  }, [uid]);

  const enrichedItems = useMemo(
    () => enrichCartItems(rawItems, productsMap),
    [rawItems, productsMap]
  );

  const totals = useMemo(
    () => calculateCartTotals(enrichedItems),
    [enrichedItems]
  );

  const eligible = useMemo(
    () => isCartEligibleForPurchase(enrichedItems),
    [enrichedItems]
  );

  async function handleRemove(productId) {
    setBusyProductId(productId);
    try {
      await removeCartItem(user.uid, productId);
      setRawItems((prev) => prev.filter((item) => item.productId !== productId));
      await refreshCartCount(user.uid, role);
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Gagal menghapus produk dari keranjang.",
      });
    } finally {
      setBusyProductId(null);
    }
  }

  async function handleIncrement(item, explicitTarget) {
    const targetQty =
      typeof explicitTarget === "number" ? explicitTarget : item.quantity + 1;
    const step = getNextCartQuantity(
      item.quantity,
      targetQty - item.quantity,
      item.stock
    );

    if (step.action === "blocked") {
      setToast({
        type: "warning",
        message: `Stok "${item.name}" hanya tersedia ${item.stock}.`,
      });
      return;
    }

    setBusyProductId(item.productId);
    try {
      await setCartItemQuantity(user.uid, item.productId, step.quantity);
      setRawItems((prev) =>
        prev.map((entry) =>
          entry.productId === item.productId
            ? { ...entry, quantity: step.quantity }
            : entry
        )
      );
      await refreshCartCount(user.uid, role);
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Gagal memperbarui jumlah produk.",
      });
    } finally {
      setBusyProductId(null);
    }
  }

  async function handleDecrement(item, explicitTarget) {
    const targetQty =
      typeof explicitTarget === "number" ? explicitTarget : item.quantity - 1;
    const step = getNextCartQuantity(
      item.quantity,
      targetQty - item.quantity,
      item.stock
    );

    if (step.action === "remove") {
      await handleRemove(item.productId);
      return;
    }

    setBusyProductId(item.productId);
    try {
      await setCartItemQuantity(user.uid, item.productId, step.quantity);
      setRawItems((prev) =>
        prev.map((entry) =>
          entry.productId === item.productId
            ? { ...entry, quantity: step.quantity }
            : entry
        )
      );
      await refreshCartCount(user.uid, role);
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Gagal mengurangi jumlah produk.",
      });
    } finally {
      setBusyProductId(null);
    }
  }

  async function handlePurchase() {
    if (!eligible) return;
    setPurchasing(true);
    setToast(null);
    try {
      await checkoutCart(user.uid);
      await refreshCartCount(user.uid, role);
      router.push("/orders?purchased=1");
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Pembelian gagal. Memuat ulang stok terbaru...",
      });
      await reloadCart();
    } finally {
      setPurchasing(false);
    }
  }

  return (
    <RouteGuard>
      <CustomerTemplate
        userEmail={user?.email || ""}
        cartCount={cartCount}
        onLogout={logout}
      >
        <div className={styles.stack}>
          <div className={styles.header}>
            <h1 className={styles.heading}>Keranjang Belanja</h1>
            <p className={styles.subheading}>
              Periksa jumlah dan ketersediaan stok sebelum melakukan pembelian.
            </p>
          </div>

          {toast && (
            <Toast
              type={toast.type}
              message={toast.message}
              onClose={() => setToast(null)}
            />
          )}

          {loading ? (
            <div className={styles.loadingWrap}>
              <Spinner size="lg" label="Memuat keranjang Anda..." />
            </div>
          ) : (
            <>
              <CartList
                items={enrichedItems}
                busyProductId={busyProductId}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onRemove={handleRemove}
              />

              <CartSummary
                totalQuantity={totals.totalQuantity}
                grandTotal={totals.grandTotal}
                isEligible={eligible}
                hasItems={enrichedItems.length > 0}
                purchasing={purchasing}
                onPurchase={handlePurchase}
              />
            </>
          )}
        </div>
      </CustomerTemplate>
    </RouteGuard>
  );
}
