"use client";

import styles from "./Checkbox.module.css";

export default function Checkbox({
  id,
  checked = false,
  onChange,
  label,
  ariaLabel,
  className = "",
  ...props
}) {
  return (
    <label
      htmlFor={id}
      className={[styles.wrapper, className].filter(Boolean).join(" ")}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        className={styles.input}
        {...props}
      />
      {label && <span className={styles.text}>{label}</span>}
    </label>
  );
}
