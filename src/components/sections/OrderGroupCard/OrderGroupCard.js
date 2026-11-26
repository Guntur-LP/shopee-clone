import {
  Badge,
  IconCheckCircle,
  IconPackage,
  PriceText,
} from "@/components/ui";
import { OrderItemRow } from "@/components/common";
import { formatOrderDate } from "@/lib/orderUtils";
import styles from "./OrderGroupCard.module.css";

export default function OrderGroupCard({ order }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.orderIdWrap}>
            <IconPackage size={16} className={styles.orderIcon} />
            <span className={styles.orderId}>Order ID: {order.id}</span>
          </span>
          <span className={styles.date}>
            {formatOrderDate(order.createdAt)}
          </span>
        </div>
        <Badge variant="success" className={styles.statusBadge}>
          <IconCheckCircle size={14} />
          Pesanan Selesai
        </Badge>
      </header>

      <div className={styles.items}>
        {(order.items || []).map((item, idx) => (
          <OrderItemRow key={`${order.id}-${item.productId}-${idx}`} item={item} />
        ))}
      </div>

      <footer className={styles.footer}>
        <span className={styles.totalLabel}>Total Pesanan:</span>
        <PriceText amount={order.totalPrice} size="lg" />
      </footer>
    </article>
  );
}
