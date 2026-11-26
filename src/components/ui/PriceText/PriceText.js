import { formatCurrency } from "@/lib/formatCurrency";
import styles from "./PriceText.module.css";

export default function PriceText({
  amount,
  variant = "brand",
  size = "md",
  className = "",
}) {
  return (
    <span
      className={[
        styles.price,
        styles[variant] || styles.brand,
        styles[size] || styles.md,
        "tabular-nums",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {formatCurrency(amount)}
    </span>
  );
}
