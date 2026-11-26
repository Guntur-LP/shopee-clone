"use client";

import { Input } from "@/components/ui";
import styles from "./SearchBar.module.css";

export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Cari nama produk...",
  ariaLabel = "Cari produk",
}) {
  return (
    <div className={styles.wrapper}>
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
    </div>
  );
}
