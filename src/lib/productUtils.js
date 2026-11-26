import { PAGE_SIZE, RECOMMENDED_COUNT } from "@/constants";

export function filterSellerProducts(
  products = [],
  { sellerId = "", category = "", search = "" } = {}
) {
  const normalizedSearch = String(search).trim().toLowerCase();

  return products.filter((product) => {
    if (sellerId && product.sellerId !== sellerId) return false;
    if (category && category !== "ALL" && product.category !== category) return false;
    if (
      normalizedSearch &&
      !String(product.name || "").toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }
    return true;
  });
}

export function paginateItems(items = [], page = 1, pageSize = PAGE_SIZE) {
  const safePageSize = Math.max(1, Number(pageSize) || PAGE_SIZE);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const startIndex = (currentPage - 1) * safePageSize;

  return {
    items: items.slice(startIndex, startIndex + safePageSize),
    currentPage,
    totalPages,
    totalItems,
  };
}

function shuffleCopy(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getRandomRecommendedProducts(
  products = [],
  count = RECOMMENDED_COUNT
) {
  const inStock = products.filter((p) => Number(p.stock) > 0);
  const outOfStock = products.filter((p) => Number(p.stock) <= 0);

  const shuffledInStock = shuffleCopy(inStock);
  if (shuffledInStock.length >= count) {
    return shuffledInStock.slice(0, count);
  }

  const remaining = count - shuffledInStock.length;
  return [...shuffledInStock, ...shuffleCopy(outOfStock).slice(0, remaining)];
}
