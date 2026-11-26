"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Button,
  IconCart,
  IconLogOut,
  IconPackage,
  IconSearch,
  IconShieldCheck,
  Logo,
} from "@/components/ui";
import styles from "./Header.module.css";

export default function Header({
  variant = "customer",
  userEmail = "",
  cartCount = 0,
  searchQuery = "",
  onSearchChange,
  onLogout,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const isSeller = variant === "seller";

  const effectiveSearch = onSearchChange ? searchQuery : localSearch;
  const userInitial = userEmail ? userEmail.charAt(0).toUpperCase() : "U";

  async function handleLogout() {
    if (onLogout) {
      await onLogout();
    }
    router.replace("/login");
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = effectiveSearch.trim();
    if (onSearchChange) {
      onSearchChange(trimmed);
      return;
    }
    if (trimmed) {
      router.push(`/dashboard?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/dashboard");
    }
  }

  if (isSeller) {
    return (
      <header className={styles.sellerHeader}>
        <div className={`wrap ${styles.sellerInner}`}>
          <Link
            href="/seller"
            className={styles.brandLink}
            aria-label="Shopee Seller Centre"
          >
            <Logo variant="brand" subtitle="Seller Centre" />
          </Link>

          <div className={styles.sellerRight}>
            {userEmail && (
              <div className={styles.userPillSeller} title={userEmail}>
                <span className={styles.avatarSeller}>{userInitial}</span>
                <span className={styles.emailText}>{userEmail}</span>
              </div>
            )}
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <IconLogOut size={15} />
              Keluar
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={styles.customerHeader}>
      <div className={styles.topUtility}>
        <div className={`wrap ${styles.utilityInner}`}>
          <div className={styles.utilityLeft}>
            <span className={styles.utilityTag}>
              <IconShieldCheck size={14} />
              Belanja Aman &amp; Stok Real-Time
            </span>
            <span className={styles.divider} aria-hidden="true">|</span>
            <Link
              href="/dashboard"
              className={styles.utilityLink}
              aria-current={pathname === "/dashboard" ? "page" : undefined}
            >
              Beranda
            </Link>
            <Link
              href="/orders"
              className={styles.utilityLink}
              aria-current={pathname === "/orders" ? "page" : undefined}
            >
              <IconPackage size={14} />
              Pesanan Saya
            </Link>
          </div>

          <div className={styles.utilityRight}>
            {userEmail && (
              <span className={styles.userPillCustomer} title={userEmail}>
                <span className={styles.avatarCustomer}>{userInitial}</span>
                <span className={styles.emailText}>{userEmail}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className={styles.utilityLogout}
            >
              <IconLogOut size={14} />
              Keluar
            </button>
          </div>
        </div>
      </div>

      <div className={`wrap ${styles.mainBar}`}>
        <Link
          href="/dashboard"
          className={styles.brandLink}
          aria-label="Beranda Shopee"
        >
          <Logo variant="inverse" />
        </Link>

        <form
          className={styles.searchForm}
          onSubmit={handleSearchSubmit}
          role="search"
        >
          <input
            type="search"
            value={effectiveSearch}
            onChange={(e) => {
              if (onSearchChange) {
                onSearchChange(e.target.value);
              } else {
                setLocalSearch(e.target.value);
              }
            }}
            placeholder="Cari produk di Shopee..."
            aria-label="Cari produk"
            className={styles.searchInput}
          />
          <button
            type="submit"
            className={styles.searchBtn}
            aria-label="Cari produk"
          >
            <IconSearch size={18} />
          </button>
        </form>

        <div className={styles.mainActions}>
          <Link
            href="/cart"
            className={[
              styles.cartIconLink,
              pathname === "/cart" ? styles.cartActive : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-label={`Keranjang belanja, ${cartCount} item`}
            aria-current={pathname === "/cart" ? "page" : undefined}
          >
            <IconCart size={24} />
            <span className={styles.cartLabel}>Keranjang</span>
            {cartCount > 0 && (
              <span className={`${styles.cartBadge} tabular-nums`}>
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
