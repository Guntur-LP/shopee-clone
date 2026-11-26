import {
  DEFAULT_PRODUCT_IMAGE,
  MAX_IMAGE_BASE64_BYTES,
  MAX_IMAGE_DIMENSION,
} from "@/constants";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_RAW_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB before client resize

export function resolveProductImage(imageUrl) {
  if (typeof imageUrl !== "string") return DEFAULT_PRODUCT_IMAGE;
  const trimmed = imageUrl.trim();
  return trimmed.length > 0 ? trimmed : DEFAULT_PRODUCT_IMAGE;
}

export function validateImageFile(file) {
  if (!file) {
    return { isValid: true, error: null };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: "Format gambar harus JPG, PNG, WebP, atau GIF.",
    };
  }

  if (file.size > MAX_RAW_UPLOAD_BYTES) {
    return {
      isValid: false,
      error: "Ukuran file gambar terlalu besar (maksimal 10 MB sebelum kompresi).",
    };
  }

  return { isValid: true, error: null };
}

export function isBase64WithinLimit(dataUrl, maxBytes = MAX_IMAGE_BASE64_BYTES) {
  if (typeof dataUrl !== "string") return false;
  return dataUrl.length <= maxBytes;
}

export function compressImageToBase64(
  file,
  { maxDimension = MAX_IMAGE_DIMENSION, maxBytes = MAX_IMAGE_BASE64_BYTES } = {}
) {
  return new Promise((resolve, reject) => {
    const check = validateImageFile(file);
    if (!check.isValid) {
      reject(new Error(check.error));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("File bukan gambar yang valid."));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const qualities = [0.75, 0.6, 0.45, 0.3];
        for (const quality of qualities) {
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          if (isBase64WithinLimit(dataUrl, maxBytes)) {
            resolve(dataUrl);
            return;
          }
        }

        reject(
          new Error(
            "Gambar masih melebihi batas 300 KB setelah dikompresi. Pilih gambar dengan resolusi lebih kecil."
          )
        );
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
