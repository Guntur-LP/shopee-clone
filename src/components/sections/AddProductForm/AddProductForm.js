"use client";

import { useState } from "react";
import {
  Button,
  IconUpload,
  Input,
  ProductImage,
  Select,
  Textarea,
} from "@/components/ui";
import { FormField, Toast } from "@/components/common";
import { PRODUCT_CATEGORIES } from "@/constants";
import { validateProductForm } from "@/lib/validators";
import { compressImageToBase64 } from "@/lib/imageUtils";
import styles from "./AddProductForm.module.css";

const INITIAL_STATE = {
  name: "",
  stock: "",
  price: "",
  category: "",
  description: "",
};

export default function AddProductForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [imageBase64, setImageBase64] = useState(null);
  const [imageError, setImageError] = useState("");
  const [compressing, setCompressing] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    setImageError("");

    if (!file) {
      setImageBase64(null);
      return;
    }

    setCompressing(true);
    try {
      const compressed = await compressImageToBase64(file);
      setImageBase64(compressed);
    } catch (err) {
      setImageBase64(null);
      setImageError(err.message || "Gagal memproses gambar.");
    } finally {
      setCompressing(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validation = validateProductForm(form);
    setErrors(validation.errors);
    if (!validation.isValid || imageError) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        stock: Number(form.stock),
        price: Number(form.price),
        category: form.category,
        description: form.description.trim(),
        imageUrl: imageBase64,
      });
      setForm(INITIAL_STATE);
      setImageBase64(null);
    } catch (err) {
      setServerError(err.message || "Gagal menambahkan produk.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h2 className={styles.title}>Tambah Produk Baru</h2>
        <p className={styles.subtitle}>
          Lengkapi informasi produk. Jika foto tidak diunggah, gambar default akan
          digunakan otomatis.
        </p>
      </div>

      {serverError && (
        <Toast
          type="error"
          message={serverError}
          onClose={() => setServerError("")}
        />
      )}

      <div className={styles.grid}>
        <div className={styles.previewCol}>
          <div className={styles.previewBox}>
            <ProductImage src={imageBase64} alt="Preview foto produk" />
          </div>

          <FormField
            id="product-image"
            label="Foto Produk (Opsional)"
            hint="JPG/PNG/WebP. Otomatis dikompres di browser (maks 300 KB)."
            error={imageError}
          >
            <label htmlFor="product-image" className={styles.dropzone}>
              <IconUpload size={20} />
              <span className={styles.dropzoneText}>
                {compressing
                  ? "Mengompresi gambar..."
                  : imageBase64
                  ? "Ganti Foto Produk"
                  : "Pilih Foto Produk"}
              </span>
              <input
                id="product-image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                disabled={compressing || submitting}
                className={styles.hiddenFileInput}
              />
            </label>
          </FormField>

          {imageBase64 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setImageBase64(null)}
            >
              Pakai Gambar Default
            </Button>
          )}
        </div>

        <div className={styles.fieldsCol}>
          <FormField
            id="product-name"
            label="Nama Produk"
            required
            hint="Minimal 6 karakter."
            error={errors.name}
          >
            <Input
              id="product-name"
              value={form.name}
              placeholder="Contoh: Sepatu Lari Ringan Pria"
              hasError={Boolean(errors.name)}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </FormField>

          <div className={styles.twoCol}>
            <FormField
              id="product-price"
              label="Harga (IDR)"
              required
              error={errors.price}
            >
              <div className={styles.priceInputWrap}>
                <span className={styles.currencyPrefix}>Rp</span>
                <Input
                  id="product-price"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="150000"
                  value={form.price}
                  hasError={Boolean(errors.price)}
                  className={styles.priceInput}
                  onChange={(e) => updateField("price", e.target.value)}
                />
              </div>
            </FormField>

            <FormField
              id="product-stock"
              label="Stok Produk"
              required
              error={errors.stock}
            >
              <Input
                id="product-stock"
                type="number"
                min="1"
                step="1"
                placeholder="10"
                value={form.stock}
                hasError={Boolean(errors.stock)}
                onChange={(e) => updateField("stock", e.target.value)}
              />
            </FormField>
          </div>

          <FormField
            id="product-category"
            label="Kategori Produk"
            required
            error={errors.category}
          >
            <Select
              id="product-category"
              value={form.category}
              hasError={Boolean(errors.category)}
              onChange={(e) => updateField("category", e.target.value)}
            >
              <option value="">-- Pilih Kategori --</option>
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            id="product-description"
            label="Deskripsi Produk"
            required
            error={errors.description}
          >
            <Textarea
              id="product-description"
              placeholder="Jelaskan spesifikasi, bahan, ukuran, atau keunggulan produk..."
              value={form.description}
              hasError={Boolean(errors.description)}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </FormField>

          <div className={styles.actions}>
            {onCancel && (
              <Button variant="secondary" onClick={onCancel} disabled={submitting}>
                Batal
              </Button>
            )}
            <Button type="submit" isLoading={submitting || compressing}>
              Simpan Produk
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
