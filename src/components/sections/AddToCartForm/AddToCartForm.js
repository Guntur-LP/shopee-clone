"use client";

import { useState } from "react";
import { Button, ErrorText, IconCart } from "@/components/ui";
import { QuantitySelector } from "@/components/common";
import { validateAddToCart } from "@/lib/cartUtils";
import styles from "./AddToCartForm.module.css";

export default function AddToCartForm({
  stock = 0,
  existingQtyInCart = 0,
  onAddToCart,
}) {
  const availableStock = Math.max(0, Number(stock) || 0);
  const [quantity, setQuantity] = useState(availableStock > 0 ? 1 : 0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const remainingCapacity = Math.max(0, availableStock - existingQtyInCart);
  const isOutOfStock = availableStock <= 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const validation = validateAddToCart({
      quantity,
      stock: availableStock,
      existingQty: existingQtyInCart,
    });

    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setSubmitting(true);
    try {
      await onAddToCart(Number(quantity));
    } catch (err) {
      setError(err.message || "Gagal menambahkan ke keranjang.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <span className={styles.label}>Kuantitas</span>
        <QuantitySelector
          value={quantity}
          min={0}
          max={remainingCapacity > 0 ? remainingCapacity : availableStock}
          disabled={isOutOfStock || submitting}
          onDecrement={() => {
            setError("");
            setQuantity((prev) => Math.max(0, (Number(prev) || 0) - 1));
          }}
          onIncrement={() => {
            setError("");
            setQuantity((prev) => {
              const next = (Number(prev) || 0) + 1;
              return next <= availableStock ? next : prev;
            });
          }}
          onChange={(raw) => {
            setError("");
            if (raw === "") {
              setQuantity("");
              return;
            }
            const parsed = parseInt(raw, 10);
            if (!Number.isNaN(parsed)) {
              setQuantity(Math.max(0, parsed));
            }
          }}
          ariaLabel="Jumlah untuk dimasukkan ke keranjang"
        />
        <span className={`${styles.stockInfo} tabular-nums`}>
          {isOutOfStock ? "Stok habis" : `Tersisa ${availableStock} buah`}
        </span>
      </div>

      {existingQtyInCart > 0 && (
        <p className={`${styles.cartNote} tabular-nums`}>
          Sudah ada {existingQtyInCart} item produk ini di keranjang Anda.
        </p>
      )}

      <ErrorText>{error}</ErrorText>

      <div className={styles.actions}>
        <Button
          type="submit"
          disabled={isOutOfStock || remainingCapacity <= 0}
          isLoading={submitting}
        >
          <IconCart size={18} />
          Masukkan Keranjang
        </Button>
      </div>
    </form>
  );
}
