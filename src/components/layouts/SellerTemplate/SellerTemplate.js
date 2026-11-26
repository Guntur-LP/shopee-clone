"use client";

import Header from "@/components/sections/Header/Header";
import styles from "./SellerTemplate.module.css";

export default function SellerTemplate({ userEmail = "", onLogout, children }) {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#top">
        Langsung ke konten
      </a>
      <Header variant="seller" userEmail={userEmail} onLogout={onLogout} />
      <main id="top" className={styles.main}>
        <div className="wrap">{children}</div>
      </main>
      <footer className={styles.footer}>
        <div className="wrap">
          © 2026 Guntur Listyo Prabowo — Seller Centre
        </div>
      </footer>
    </div>
  );
}
