import { IconCheckCircle, Logo } from "@/components/ui";
import styles from "./AuthTemplate.module.css";

export default function AuthTemplate({ title, subtitle, children }) {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#top">
        Langsung ke konten
      </a>

      <header className={styles.topBar}>
        <div className={`wrap ${styles.topInner}`}>
          <Logo variant="brand" subtitle={title} />
          <span className={styles.topHint}>Butuh bantuan?</span>
        </div>
      </header>

      <main id="top" className={styles.main}>
        <div className={`wrap ${styles.split}`}>
          <section
            className={styles.brandShowcase}
            aria-label="Shopee"
          >
            {/* Iconic centered Shopee-style bag artwork */}
            <div className={styles.artwork} aria-hidden="true">
              <svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                fill="none"
                className={styles.bagSvg}
              >
                {/* Soft halo ring */}
                <circle
                  cx="100"
                  cy="104"
                  r="86"
                  fill="rgba(255, 255, 255, 0.1)"
                />
                {/* Floating accent sparkles */}
                <path
                  d="M36 48L39 55L46 58L39 61L36 68L33 61L26 58L33 55L36 48Z"
                  fill="rgba(255, 255, 255, 0.85)"
                />
                <circle cx="166" cy="54" r="5" fill="rgba(255, 255, 255, 0.75)" />
                <circle cx="174" cy="128" r="3.5" fill="rgba(255, 255, 255, 0.55)" />
                <circle cx="28" cy="134" r="4" fill="rgba(255, 255, 255, 0.6)" />

                {/* Bag handle */}
                <path
                  d="M72 68V56C72 40.536 84.536 28 100 28C115.464 28 128 40.536 128 56V68"
                  stroke="#FFFFFF"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {/* Main shopping bag body */}
                <path
                  d="M44 74C44 68.477 48.477 64 54 64H146C151.523 64 156 68.477 156 74L162 158C162.46 164.44 157.36 170 150.9 170H49.1C42.64 170 37.54 164.44 38 158L44 74Z"
                  fill="#FFFFFF"
                />
                {/* Bold S emblem inside bag */}
                <path
                  d="M119 99C118.4 91.5 110.8 86 100.5 86C89.5 86 81.5 92.2 81.5 100.6C81.5 108.4 87.6 112.5 98.4 114.6L104.2 115.8C112.1 117.4 115.2 120.2 115.2 124.9C115.2 130.6 109.4 134.8 100.6 134.8C91.5 134.8 85.4 130.7 84.3 123.5"
                  stroke="#EE4D2D"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className={styles.brandCopy}>
              <h1 className={styles.brandTitle}>Shopee</h1>
              <p className={styles.brandTagline}>
                Tempat Belanja Online No. 1 di Indonesia
              </p>
            </div>

            <ul className={styles.trustRow}>
              <li>
                <IconCheckCircle size={15} />
                <span>Stok Real-Time</span>
              </li>
              <li>
                <IconCheckCircle size={15} />
                <span>Checkout Aman</span>
              </li>
              <li>
                <IconCheckCircle size={15} />
                <span>Seller &amp; Customer</span>
              </li>
            </ul>
          </section>

          <section className={styles.formCard} aria-label={title}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>{title}</h2>
              {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
            </div>
            {children}
          </section>
        </div>
      </main>
    </div>
  );
}
