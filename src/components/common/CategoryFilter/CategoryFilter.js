"use client";

import { Select } from "@/components/ui";
import { PRODUCT_CATEGORIES } from "@/constants";
import styles from "./CategoryFilter.module.css";

export default function CategoryFilter({
  value = "ALL",
  onChange,
  includeAllOption = true,
  ariaLabel = "Filter kategori produk",
}) {
  return (
    <div className={styles.wrapper}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
      >
        {includeAllOption && <option value="ALL">Semua Kategori</option>}
        {PRODUCT_CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </Select>
    </div>
  );
}
