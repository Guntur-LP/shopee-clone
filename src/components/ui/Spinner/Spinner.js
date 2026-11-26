import styles from "./Spinner.module.css";

export default function Spinner({ size = "md", label = "Memuat..." }) {
  return (
    <div className={styles.container} role="status" aria-live="polite">
      <span
        className={[styles.spinner, styles[size] || styles.md].join(" ")}
        aria-hidden="true"
      />
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
