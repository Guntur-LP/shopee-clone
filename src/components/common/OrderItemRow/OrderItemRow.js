import { PriceText, ProductImage } from "@/components/ui";
import styles from "./OrderItemRow.module.css";

export default function OrderItemRow({ item }) {
  return (
    <div className={styles.row}>
      <div className={styles.thumb}>
        <ProductImage src={item.imageUrl} alt={item.name} />
      </div>

      <div className={styles.details}>
        <p className={styles.name}>{item.name}</p>
        <p className={`${styles.qty} tabular-nums`}>
          Jumlah: {item.quantity} ×{" "}
          <PriceText amount={item.price} variant="muted" size="sm" />
        </p>
      </div>

      <div className={styles.subtotal}>
        <PriceText amount={item.subtotal} variant="ink" size="md" />
      </div>
    </div>
  );
}
