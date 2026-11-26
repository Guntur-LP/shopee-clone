"use client";

import styles from "./Pagination.module.css";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav className={styles.nav} aria-label="Navigasi halaman">
      <button
        type="button"
        className={styles.btn}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Sebelumnya
      </button>

      <div className={styles.pages}>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={[
              styles.pageBtn,
              page === currentPage ? styles.active : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={page === currentPage ? "page" : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={styles.btn}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Berikutnya
      </button>
    </nav>
  );
}
