export const PRODUCT_CATEGORIES = [
  "Elektronik",
  "Fashion Pria",
  "Fashion Wanita",
  "Kesehatan & Kecantikan",
  "Rumah Tangga",
  "Makanan & Minuman",
  "Olahraga",
  "Lainnya",
];

export const PAGE_SIZE = 10;
export const RECOMMENDED_COUNT = 10;
export const DEFAULT_PRODUCT_IMAGE = "/images/default-product.png";
export const MAX_IMAGE_BASE64_BYTES = 300 * 1024; // ~300 KB client target (Firestore rules cap at 450 KB)
export const MAX_IMAGE_DIMENSION = 800;

export const USER_ROLES = {
  CUSTOMER: "customer",
  SELLER: "seller",
};
