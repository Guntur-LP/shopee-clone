"use client";

import Link from "next/link";
import { Badge, Button, PriceText, ProductImage } from "@/components/ui";
import QuantitySelector from "@/components/common/QuantitySelector/QuantitySelector";
import styles from "./CartItemRow.module.css";

export default function CartItemRow({
  item,
  busy = false,
  onIncrement,
  onDecrement,
  onRemove,
}) {
  const isUnavailable = item.issue === "UNAVAILABLE";
  const isInsufficient = item.issue === "INSUFFICIENT_STOCK";
  const hasIssue = !item.isEligible;

  return (
    <article
      className={[styles.row, hasIssue ? styles.invalidRow : ""]
        .filter(Boolean)
        .join(" ")}
      data-eligible={item.isEligible ? "true" : "false"}
    >
      <div className={styles.thumb}>
        <ProductImage src={item.imageUrl} alt={item.name} />
      </div>

      <div className={styles.info}>
        <div className={styles.nameBlock}>
          {isUnavailable ? (
            <p className={styles.name}>{item.name}</p>
          ) : (
            <Link href={`/products/${item.productId}`} className={styles.nameLink}>
              {item.name}
            </Link>
          )}
          <div className={styles.meta}>
            {!isUnavailable && (
              <>
                <PriceText amount={item.price} variant="ink" size="sm" />
                <span className={`${styles.stockMeta} tabular-nums`}>
                  Stok tersedia: {item.stock}
                </span>
              </>
            )}
          </div>

          {isUnavailable && (
            <Badge variant="danger">Produk tidak lagi tersedia</Badge>
          )}
          {isInsufficient && (
            <Badge variant="danger">
              Stok tidak mencukupi (sisa {item.stock})
            </Badge>
          )}
        </div>

        <div className={styles.controls}>
          <QuantitySelector
            value={item.quantity}
            min={0}
            max={isUnavailable ? 0 : item.stock}
            disabled={busy || isUnavailable}
            onIncrement={() => onIncrement(item)}
            onDecrement={() => onDecrement(item)}
            onChange={(raw) => {
              const parsed = parseInt(raw, 10);
              if (Number.isNaN(parsed)) return;
              if (parsed <= 0) {
                onRemove(item.productId);
              } else if (parsed > item.quantity && parsed <= item.stock) {
                onIncrement(item, parsed);
              } else if (parsed < item.quantity) {
                onDecrement(item, parsed);
              }
            }}
            ariaLabel={`Jumlah ${item.name}`}
          />

          <div className={styles.lineTotal}>
            <span className={styles.lineLabel}>Subtotal</span>
            <PriceText amount={item.lineTotal} size="md" />
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={busy}
            onClick={() => onRemove(item.productId)}
          >
            Hapus
          </Button>
        </div>
      </div>
    </article>
  );
}
