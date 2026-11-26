import { PRODUCT_CATEGORIES, USER_ROLES } from "@/constants";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  return trimmed.length > 0 && trimmed.length <= 254 && EMAIL_REGEX.test(trimmed);
}

export function validateLoginForm({ email = "", password = "" } = {}) {
  const errors = {};
  const trimmedEmail = String(email).trim();

  if (!trimmedEmail) {
    errors.email = "Email wajib diisi.";
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = "Format email tidak valid.";
  }

  if (!String(password)) {
    errors.password = "Password wajib diisi.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegisterForm({
  role = "",
  email = "",
  password = "",
  confirmPassword = "",
} = {}) {
  const errors = {};
  const validRoles = [USER_ROLES.CUSTOMER, USER_ROLES.SELLER];

  if (!role || !validRoles.includes(role)) {
    errors.role = "Pilih peran sebagai Customer atau Seller.";
  }

  const trimmedEmail = String(email).trim();
  if (!trimmedEmail) {
    errors.email = "Email wajib diisi.";
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = "Format email tidak valid.";
  }

  const passStr = String(password);
  if (!passStr) {
    errors.password = "Password wajib diisi.";
  } else if (passStr.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }

  if (!String(confirmPassword)) {
    errors.confirmPassword = "Konfirmasi password wajib diisi.";
  } else if (String(confirmPassword) !== passStr) {
    errors.confirmPassword = "Konfirmasi password tidak cocok dengan password.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProductForm({
  name = "",
  stock = "",
  price = "",
  category = "",
  description = "",
} = {}) {
  const errors = {};
  const trimmedName = String(name).trim();

  if (trimmedName.length <= 5) {
    errors.name = "Nama produk harus lebih dari 5 karakter (minimal 6 karakter).";
  } else if (trimmedName.length > 200) {
    errors.name = "Nama produk maksimal 200 karakter.";
  }

  const parsedStock = Number(stock);
  if (
    stock === "" ||
    stock === null ||
    Number.isNaN(parsedStock) ||
    !Number.isInteger(parsedStock) ||
    parsedStock <= 0
  ) {
    errors.stock = "Stok produk harus berupa bilangan bulat lebih besar dari 0.";
  }

  const parsedPrice = Number(price);
  if (
    price === "" ||
    price === null ||
    Number.isNaN(parsedPrice) ||
    parsedPrice <= 0
  ) {
    errors.price = "Harga produk harus lebih besar dari 0.";
  }

  if (!category || !PRODUCT_CATEGORIES.includes(category)) {
    errors.category = "Pilih kategori produk yang valid.";
  }

  const trimmedDesc = String(description).trim();
  if (!trimmedDesc) {
    errors.description = "Deskripsi produk wajib diisi.";
  } else if (trimmedDesc.length > 5000) {
    errors.description = "Deskripsi produk maksimal 5000 karakter.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
