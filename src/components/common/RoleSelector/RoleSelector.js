"use client";

import { USER_ROLES } from "@/constants";
import { IconShoppingBag, IconStore } from "@/components/ui";
import styles from "./RoleSelector.module.css";

const ROLE_OPTIONS = [
  {
    value: USER_ROLES.CUSTOMER,
    title: "Customer",
    description: "Belanja produk, kelola keranjang, dan lacak pesanan.",
    Icon: IconShoppingBag,
  },
  {
    value: USER_ROLES.SELLER,
    title: "Seller",
    description: "Buka toko, tambah produk, dan kelola stok sendiri.",
    Icon: IconStore,
  },
];

export default function RoleSelector({ value = "", onChange, hasError = false }) {
  return (
    <div
      className={styles.grid}
      role="radiogroup"
      aria-label="Pilih peran akun"
      aria-invalid={hasError || undefined}
    >
      {ROLE_OPTIONS.map((option) => {
        const selected = value === option.value;
        const Icon = option.Icon;
        return (
          <label
            key={option.value}
            className={[
              styles.option,
              selected ? styles.selected : "",
              hasError && !selected ? styles.error : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <input
              type="radio"
              name="role"
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className={styles.radio}
            />
            <div className={styles.topRow}>
              <span className={styles.iconBox}>
                <Icon size={18} />
              </span>
              <span className={styles.title}>{option.title}</span>
            </div>
            <span className={styles.desc}>{option.description}</span>
          </label>
        );
      })}
    </div>
  );
}
