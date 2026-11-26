import { DEFAULT_PRODUCT_IMAGE } from "@/constants";

export function validateAddToCart({ quantity, stock, existingQty = 0 } = {}) {
  const qty = Number(quantity);
  const availableStock = Number(stock);
  const currentInCart = Number(existingQty) || 0;

  if (!Number.isInteger(qty) || qty <= 0) {
    return {
      isValid: false,
      error: "Jumlah produk yang ditambahkan tidak boleh nol atau negatif.",
    };
  }

  if (availableStock <= 0) {
    return {
      isValid: false,
      error: "Stok produk sedang habis.",
    };
  }

  if (qty + currentInCart > availableStock) {
    const remaining = Math.max(0, availableStock - currentInCart);
    return {
      isValid: false,
      error:
        currentInCart > 0
          ? `Stok tidak mencukupi. Sudah ada ${currentInCart} di keranjang (maksimal tambah ${remaining} lagi).`
          : `Stok tidak mencukupi. Stok tersedia hanya ${availableStock}.`,
    };
  }

  return { isValid: true, error: null };
}

export function enrichCartItems(rawCartItems = [], productsById = {}) {
  return rawCartItems.map((cartItem) => {
    const product = productsById[cartItem.productId];

    if (!product) {
      return {
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        name: "Produk tidak lagi tersedia",
        imageUrl: DEFAULT_PRODUCT_IMAGE,
        price: 0,
        stock: 0,
        lineTotal: 0,
        isEligible: false,
        issue: "UNAVAILABLE",
      };
    }

    const price = Number(product.price) || 0;
    const stock = Number(product.stock) || 0;
    const lineTotal = price * cartItem.quantity;
    const hasEnoughStock = stock >= cartItem.quantity && stock > 0;

    return {
      productId: cartItem.productId,
      quantity: cartItem.quantity,
      name: product.name,
      imageUrl: product.imageUrl || DEFAULT_PRODUCT_IMAGE,
      price,
      stock,
      lineTotal,
      isEligible: hasEnoughStock,
      issue: hasEnoughStock ? null : "INSUFFICIENT_STOCK",
    };
  });
}

export function calculateCartTotals(enrichedItems = []) {
  return enrichedItems.reduce(
    (acc, item) => ({
      grandTotal: acc.grandTotal + (Number(item.lineTotal) || 0),
      totalQuantity: acc.totalQuantity + (Number(item.quantity) || 0),
    }),
    { grandTotal: 0, totalQuantity: 0 }
  );
}

export function isCartEligibleForPurchase(enrichedItems = []) {
  return enrichedItems.length > 0 && enrichedItems.every((item) => item.isEligible);
}

export function getNextCartQuantity(currentQty, delta, availableStock) {
  const nextQty = Number(currentQty) + Number(delta);

  if (nextQty <= 0) {
    return { action: "remove", quantity: 0 };
  }

  if (delta > 0 && nextQty > Number(availableStock)) {
    return { action: "blocked", quantity: Number(currentQty) };
  }

  return { action: "update", quantity: nextQty };
}
