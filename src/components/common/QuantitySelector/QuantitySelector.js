"use client";

import styles from "./QuantitySelector.module.css";

export default function QuantitySelector({
  value = 1,
  min = 0,
  max = Infinity,
  disabled = false,
  onIncrement,
  onDecrement,
  onChange,
  ariaLabel = "Jumlah produk",
}) {
  const numericValue = Number(value) || 0;
  const disableDec = disabled || numericValue <= min;
  const disableInc = disabled || numericValue >= max;

  return (
    <div className={styles.group} role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={styles.stepBtn}
        onClick={onDecrement}
        disabled={disableDec}
        aria-label="Kurangi jumlah"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={Number.isFinite(max) ? max : undefined}
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange?.(e.target.value)}
        className={`${styles.input} tabular-nums`}
      />
      <button
        type="button"
        className={styles.stepBtn}
        onClick={onIncrement}
        disabled={disableInc}
        aria-label="Tambah jumlah"
      >
        +
      </button>
    </div>
  );
}
