"use client";

import { useEffect, useMemo, useState } from "react";
import { SellerTemplate } from "@/components/layouts";
import {
  Button,
  IconAlertTriangle,
  IconPackage,
  IconPlus,
  IconStore,
  IconTrash,
  Spinner,
} from "@/components/ui";
import {
  CategoryFilter,
  Pagination,
  SearchBar,
  Toast,
} from "@/components/common";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import AddProductForm from "@/components/sections/AddProductForm/AddProductForm";
import SellerProductTable from "@/components/sections/SellerProductTable/SellerProductTable";
import ConfirmDeleteModal from "@/components/sections/ConfirmDeleteModal/ConfirmDeleteModal";
import { useAuth } from "@/hooks/useAuth";
import {
  createProduct,
  deleteProductsBatch,
  getSellerProducts,
} from "@/services/productService";
import { filterSellerProducts, paginateItems } from "@/lib/productUtils";
import { PAGE_SIZE } from "@/constants";
import styles from "./page.module.css";

export default function SellerPage() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [page, setPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const uid = user?.uid;

  useEffect(() => {
    let active = true;
    async function fetchProducts() {
      if (!uid) return;
      try {
        const data = await getSellerProducts(uid);
        if (!active) return;
        setProducts(data);
      } catch (err) {
        if (!active) return;
        setToast({
          type: "error",
          message: err.message || "Gagal memuat daftar produk Anda.",
        });
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchProducts();
    return () => {
      active = false;
    };
  }, [uid]);

  const stats = useMemo(() => {
    const totalStock = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
    const lowStock = products.filter((p) => (Number(p.stock) || 0) <= 5).length;
    return {
      totalProducts: products.length,
      totalStock,
      lowStock,
    };
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterSellerProducts(products, {
        sellerId: uid || "",
        category,
        search,
      }),
    [products, uid, category, search]
  );

  const paginated = useMemo(
    () => paginateItems(filteredProducts, page, PAGE_SIZE),
    [filteredProducts, page]
  );

  async function handleAddProduct(payload) {
    const created = await createProduct({
      ...payload,
      sellerId: user.uid,
    });
    setProducts((prev) => [created, ...prev]);
    setShowAddForm(false);
    setPage(1);
    setToast({
      type: "success",
      message: `Produk "${created.name}" berhasil ditambahkan.`,
    });
  }

  function handleToggleSelect(productId) {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function handleToggleSelectAll(pageIds, shouldSelect) {
    if (shouldSelect) {
      setSelectedIds((prev) => [...new Set([...prev, ...pageIds])]);
    } else {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    }
  }

  async function handleConfirmDelete() {
    if (!selectedIds.length) return;
    setDeleting(true);
    try {
      await deleteProductsBatch(selectedIds);
      const deletedSet = new Set(selectedIds);
      setProducts((prev) => prev.filter((item) => !deletedSet.has(item.id)));
      setSelectedIds([]);
      setDeleteModalOpen(false);
      setToast({
        type: "success",
        message: `${deletedSet.size} produk berhasil dihapus.`,
      });
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Gagal menghapus produk terpilih.",
      });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <RouteGuard>
      <SellerTemplate userEmail={user?.email || ""} onLogout={logout}>
        <div className={styles.stack}>
          <div className={styles.pageHeader}>
            <div>
              <h1 className={styles.heading}>Kelola Produk Saya</h1>
              <p className={styles.subheading}>
                Pantau stok, tambah katalog baru, dan kelola daftar produk toko
                Anda secara real-time.
              </p>
            </div>
            <Button
              variant={showAddForm ? "secondary" : "primary"}
              onClick={() => setShowAddForm((prev) => !prev)}
            >
              {!showAddForm && <IconPlus size={18} />}
              {showAddForm ? "Tutup Form" : "Tambah Produk"}
            </Button>
          </div>

          {/* Seller KPI Stat Cards */}
          <section className={styles.statsGrid} aria-label="Ringkasan toko">
            <div className={styles.statCard}>
              <span className={`${styles.statIcon} ${styles.iconBrand}`}>
                <IconPackage size={20} />
              </span>
              <div>
                <p className={styles.statLabel}>Total Produk</p>
                <p className={`${styles.statValue} tabular-nums`}>
                  {stats.totalProducts}
                </p>
              </div>
            </div>

            <div className={styles.statCard}>
              <span className={`${styles.statIcon} ${styles.iconSuccess}`}>
                <IconStore size={20} />
              </span>
              <div>
                <p className={styles.statLabel}>Total Stok Unit</p>
                <p className={`${styles.statValue} tabular-nums`}>
                  {stats.totalStock}
                </p>
              </div>
            </div>

            <div className={styles.statCard}>
              <span className={`${styles.statIcon} ${styles.iconWarning}`}>
                <IconAlertTriangle size={20} />
              </span>
              <div>
                <p className={styles.statLabel}>Stok Menipis (≤5)</p>
                <p className={`${styles.statValue} tabular-nums`}>
                  {stats.lowStock}
                </p>
              </div>
            </div>
          </section>

          {toast && (
            <Toast
              type={toast.type}
              message={toast.message}
              onClose={() => setToast(null)}
            />
          )}

          {showAddForm && (
            <AddProductForm
              onSubmit={handleAddProduct}
              onCancel={() => setShowAddForm(false)}
            />
          )}

          <div className={styles.toolbar}>
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setPage(1);
              }}
              placeholder="Cari nama produk Anda..."
            />
            <CategoryFilter
              value={category}
              onChange={(val) => {
                setCategory(val);
                setPage(1);
              }}
            />
            <Button
              variant="danger"
              disabled={selectedIds.length === 0}
              onClick={() => setDeleteModalOpen(true)}
            >
              <IconTrash size={16} />
              Hapus Terpilih ({selectedIds.length})
            </Button>
          </div>

          {loading ? (
            <div className={styles.loadingWrap}>
              <Spinner label="Memuat katalog produk Anda..." />
            </div>
          ) : (
            <>
              <SellerProductTable
                products={paginated.items}
                selectedIds={selectedIds}
                onToggleSelect={handleToggleSelect}
                onToggleSelectAll={handleToggleSelectAll}
              />
              <Pagination
                currentPage={paginated.currentPage}
                totalPages={paginated.totalPages}
                onPageChange={(nextPage) => setPage(nextPage)}
              />
            </>
          )}
        </div>

        <ConfirmDeleteModal
          isOpen={deleteModalOpen}
          count={selectedIds.length}
          isDeleting={deleting}
          onCancel={() => setDeleteModalOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      </SellerTemplate>
    </RouteGuard>
  );
}
