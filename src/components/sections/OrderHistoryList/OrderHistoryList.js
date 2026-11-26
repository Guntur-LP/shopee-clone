"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import OrderGroupCard from "@/components/sections/OrderGroupCard/OrderGroupCard";
import styles from "./OrderHistoryList.module.css";

export default function OrderHistoryList({ orders = [] }) {
  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <h2 className={styles.emptyTitle}>Belum ada riwayat pesanan</h2>
        <p className={styles.emptyDesc}>
          Pesanan yang telah Anda beli dari keranjang akan tercatat rapi di sini.
        </p>
        <Link href="/dashboard">
          <Button>Mulai Belanja</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {orders.map((order) => (
        <OrderGroupCard key={order.id} order={order} />
      ))}
    </div>
  );
}
