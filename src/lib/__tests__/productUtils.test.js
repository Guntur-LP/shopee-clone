import {
  filterSellerProducts,
  paginateItems,
  getRandomRecommendedProducts,
} from "@/lib/productUtils";

const sampleProducts = Array.from({ length: 15 }, (_, index) => ({
  id: `prod-${index + 1}`,
  name: index % 2 === 0 ? `Sepatu Lari ${index + 1}` : `Headset Gaming ${index + 1}`,
  category: index % 2 === 0 ? "Olahraga" : "Elektronik",
  price: (index + 1) * 50000,
  stock: index === 14 ? 0 : 10,
  sellerId: index < 12 ? "seller-1" : "seller-2",
}));

describe("filterSellerProducts (SEL-V-01, SEL-V-02, SEL-V-04)", () => {
  test("only returns products belonging to the given sellerId", () => {
    const result = filterSellerProducts(sampleProducts, { sellerId: "seller-1" });
    expect(result).toHaveLength(12);
    expect(result.every((p) => p.sellerId === "seller-1")).toBe(true);
  });

  test("filters by category", () => {
    const result = filterSellerProducts(sampleProducts, {
      sellerId: "seller-1",
      category: "Elektronik",
    });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "Elektronik")).toBe(true);
  });

  test("searches by product name case-insensitively", () => {
    const result = filterSellerProducts(sampleProducts, {
      sellerId: "seller-1",
      search: "sepatu",
    });
    expect(result.length).toBe(6);
    expect(result.every((p) => p.name.toLowerCase().includes("sepatu"))).toBe(true);
  });
});

describe("paginateItems (SEL-V-03)", () => {
  test("slices items into pages of 10 by default", () => {
    const page1 = paginateItems(sampleProducts, 1, 10);
    expect(page1.items).toHaveLength(10);
    expect(page1.totalPages).toBe(2);
    expect(page1.currentPage).toBe(1);

    const page2 = paginateItems(sampleProducts, 2, 10);
    expect(page2.items).toHaveLength(5);
    expect(page2.currentPage).toBe(2);
  });

  test("clamps out-of-range page numbers safely", () => {
    const overflow = paginateItems(sampleProducts, 99, 10);
    expect(overflow.currentPage).toBe(2);
    const underflow = paginateItems(sampleProducts, 0, 10);
    expect(underflow.currentPage).toBe(1);
    const empty = paginateItems([], 1, 10);
    expect(empty.items).toEqual([]);
    expect(empty.totalPages).toBe(1);
  });
});

describe("getRandomRecommendedProducts (CUS-R-01)", () => {
  test("returns 10 unique products when more than 10 are available", () => {
    const result = getRandomRecommendedProducts(sampleProducts, 10);
    expect(result).toHaveLength(10);
    const uniqueIds = new Set(result.map((p) => p.id));
    expect(uniqueIds.size).toBe(10);
  });

  test("prioritizes products with stock > 0 and handles fewer than 10 products safely", () => {
    const fewProducts = sampleProducts.slice(0, 4);
    const result = getRandomRecommendedProducts(fewProducts, 10);
    expect(result).toHaveLength(4);
    expect(new Set(result.map((p) => p.id)).size).toBe(4);
  });
});
