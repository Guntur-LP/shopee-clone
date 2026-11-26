import {
  validateAddToCart,
  enrichCartItems,
  calculateCartTotals,
  isCartEligibleForPurchase,
  getNextCartQuantity,
} from "@/lib/cartUtils";

describe("validateAddToCart (PD-C-01..03)", () => {
  test("rejects zero or negative quantity", () => {
    expect(validateAddToCart({ quantity: 0, stock: 5 }).isValid).toBe(false);
    expect(validateAddToCart({ quantity: -1, stock: 5 }).isValid).toBe(false);
  });

  test("rejects when requested + existing cart quantity exceeds stock", () => {
    expect(validateAddToCart({ quantity: 6, stock: 5, existingQty: 0 }).isValid).toBe(false);
    expect(validateAddToCart({ quantity: 3, stock: 5, existingQty: 3 }).isValid).toBe(false);
  });

  test("accepts valid quantity within available stock", () => {
    expect(validateAddToCart({ quantity: 2, stock: 5, existingQty: 3 }).isValid).toBe(true);
  });
});

describe("enrichCartItems, calculateCartTotals & eligibility (CART-V-05..07, CART-P-01)", () => {
  const productsMap = {
    p1: { id: "p1", name: "Kopi Arabika", price: 50000, stock: 5, imageUrl: null },
    p2: { id: "p2", name: "Tumbler Stainless", price: 120000, stock: 1, imageUrl: "data:image/jpeg;base64,abc" },
  };

  test("computes line totals, grand total, and flags insufficient stock or deleted products", () => {
    const rawCart = [
      { productId: "p1", quantity: 2 },
      { productId: "p2", quantity: 3 }, // exceeds stock (1)
      { productId: "p3", quantity: 1 }, // deleted by seller
    ];

    const enriched = enrichCartItems(rawCart, productsMap);
    expect(enriched[0].lineTotal).toBe(100000);
    expect(enriched[0].isEligible).toBe(true);
    expect(enriched[0].issue).toBeNull();

    expect(enriched[1].lineTotal).toBe(360000);
    expect(enriched[1].isEligible).toBe(false);
    expect(enriched[1].issue).toBe("INSUFFICIENT_STOCK");

    expect(enriched[2].isEligible).toBe(false);
    expect(enriched[2].issue).toBe("UNAVAILABLE");

    const totals = calculateCartTotals(enriched);
    expect(totals.grandTotal).toBe(460000);
    expect(totals.totalQuantity).toBe(6);
    expect(isCartEligibleForPurchase(enriched)).toBe(false);
  });

  test("marks cart eligible only when non-empty and all items have sufficient stock", () => {
    expect(isCartEligibleForPurchase([])).toBe(false);
    const validCart = enrichCartItems([{ productId: "p1", quantity: 2 }], productsMap);
    expect(isCartEligibleForPurchase(validCart)).toBe(true);
  });
});

describe("getNextCartQuantity (CART-U-01..03)", () => {
  test("increases quantity only if enough stock is available", () => {
    expect(getNextCartQuantity(2, 1, 5)).toEqual({ action: "update", quantity: 3 });
    expect(getNextCartQuantity(5, 1, 5)).toEqual({ action: "blocked", quantity: 5 });
  });

  test("decreases quantity and removes when reaching zero", () => {
    expect(getNextCartQuantity(2, -1, 5)).toEqual({ action: "update", quantity: 1 });
    expect(getNextCartQuantity(1, -1, 5)).toEqual({ action: "remove", quantity: 0 });
  });
});
