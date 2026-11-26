"use client";

import { useEffect, useState } from "react";
import { CustomerTemplate } from "@/components/layouts";
import { Spinner } from "@/components/ui";
import { Toast } from "@/components/common";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import OrderHistoryList from "@/components/sections/OrderHistoryList/OrderHistoryList";
import { useAuth } from "@/hooks/useAuth";
import { getUserOrders } from "@/services/orderService";
import { sortOrdersByDateDesc } from "@/lib/orderUtils";
import styles from "./page.module.css";

export default function OrdersPage() {
  const { user, cartCount, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const uid = user?.uid;

  useEffect(() => {
    let active = true;

    async function loadOrders() {
      if (!uid) return;
      try {
        const list = await getUserOrders(uid);
        if (!active) return;
        setOrders(sortOrdersByDateDesc(list));
        if (
          typeof window !== "undefined" &&
          new URLSearchParams(window.location.search).get("purchased") === "1"
        ) {
          setToast({
            type: "success",
            message: "Pembelian berhasil! Pesanan Anda telah tercatat di riwayat.",
          });
        }
      } catch (err) {
        if (!active) return;
        setToast({
          type: "error",
          message: err.message || "Gagal memuat riwayat pesanan.",
        });
      } finally {
        if (active) setLoading(false);
      }
    }

    loadOrders();
    return () => {
      active = false;
    };
  }, [uid]);

  return (
    <RouteGuard>
      <CustomerTemplate
        userEmail={user?.email || ""}
        cartCount={cartCount}
        onLogout={logout}
      >
        <div className={styles.stack}>
          <div className={styles.header}>
            <h1 className={styles.heading}>Riwayat Pesanan</h1>
            <p className={styles.subheading}>
              Semua transaksi pembelian Anda dikelompokkan berdasarkan Order ID.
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
              <Spinner size="lg" label="Memuat riwayat pesanan..." />
            </div>
          ) : (
            <OrderHistoryList orders={orders} />
          )}
        </div>
      </CustomerTemplate>
    </RouteGuard>
  );
}
