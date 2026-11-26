import styles from "./Logo.module.css";

export default function Logo({ variant = "inverse", subtitle = "" }) {
  return (
    <span
      className={[styles.logo, styles[variant] || styles.inverse].join(" ")}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className={styles.mark}
      >
        <path
          d="M9.5 9V7.5C9.5 5.015 11.515 3 14 3C16.485 3 18.5 5.015 18.5 7.5V9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="4.5"
          y="9"
          width="19"
          height="16"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M11 16.5C11 18.157 12.343 19.5 14 19.5C15.657 19.5 17 18.157 17 16.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className={styles.textGroup}>
        <span className={styles.wordmark}>Shopee</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
    </span>
  );
}
