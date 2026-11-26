"use client";

import {
  Badge,
  Checkbox,
  PriceText,
  ProductImage,
} from "@/components/ui";
import styles from "./SellerProductTable.module.css";

export default function SellerProductTable({
  products = [],
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
}) {
  const pageIds = products.map((p) => p.id);
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Belum ada produk yang cocok</p>
        <p className={styles.emptyDesc}>
          Tambahkan produk baru untuk mulai berjualan, atau ubah kata kunci dan
          filter kategori.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkCol}>
              <Checkbox
                id="select-all-products"
                checked={allPageSelected}
                onChange={() => onToggleSelectAll(pageIds, !allPageSelected)}
                ariaLabel="Pilih semua produk di halaman ini"
              />
            </th>
            <th>Produk</th>
            <th>Kategori</th>
            <th className={styles.numCol}>Harga</th>
            <th className={styles.numCol}>Stok</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isSelected = selectedIds.includes(product.id);
            const stockNum = Number(product.stock) || 0;
            return (
              <tr
                key={product.id}
                className={isSelected ? styles.selectedRow : styles.row}
              >
                <td className={styles.checkCol}>
                  <Checkbox
                    id={`select-${product.id}`}
                    checked={isSelected}
                    onChange={() => onToggleSelect(product.id)}
                    ariaLabel={`Pilih ${product.name}`}
                  />
                </td>
                <td>
                  <div className={styles.productCell}>
                    <div className={styles.thumb}>
                      <ProductImage src={product.imageUrl} alt={product.name} />
                    </div>
                    <div className={styles.productMeta}>
                      <p className={styles.productName}>{product.name}</p>
                      <p className={styles.productDesc}>{product.description}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <Badge variant="neutral">{product.category}</Badge>
                </td>
                <td className={styles.numCol}>
                  <PriceText amount={product.price} size="sm" />
                </td>
                <td className={`${styles.numCol} tabular-nums`}>
                  {stockNum === 0 ? (
                    <Badge variant="danger">Habis (0)</Badge>
                  ) : stockNum <= 5 ? (
                    <Badge variant="warning">Menipis ({stockNum})</Badge>
                  ) : (
                    <Badge variant="success">{stockNum} unit</Badge>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
