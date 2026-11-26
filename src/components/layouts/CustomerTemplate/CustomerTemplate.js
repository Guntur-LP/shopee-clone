"use client";

import Link from "next/link";
import Header from "@/components/sections/Header/Header";
import { Logo } from "@/components/ui";
import styles from "./CustomerTemplate.module.css";

export default function CustomerTemplate({
  userEmail = "",
  cartCount = 0,
  searchQuery = "",
  onSearchChange,
  onLogout,
  children,
}) {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#top">
        Langsung ke konten
      </a>
      <Header
        variant="customer"
        userEmail={userEmail}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onLogout={onLogout}
      />
      <main id="top" className={styles.main}>
        <div className="wrap">{children}</div>
      </main>
      <footer className={styles.footer}>
        <div className={`wrap ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <Logo variant="brand" />
            <p className={styles.footerDesc}>
              Platform belanja online modern dengan katalog seller real-time,
              keranjang tervalidasi stok, dan riwayat pesanan otomatis.
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Tautan cepat">
            <Link href="/dashboard">Beranda</Link>
            <Link href="/cart">Keranjang Belanja</Link>
            <Link href="/orders">Pesanan Saya</Link>
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <div className="wrap">
            © 2026 Guntur Listyo Prabowo
          </div>
        </div>
      </footer>
    </div>
  );
}
