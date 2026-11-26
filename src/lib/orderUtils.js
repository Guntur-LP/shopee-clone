import { DEFAULT_PRODUCT_IMAGE } from "@/constants";

export function buildOrderPayload(userId, eligibleCartItems = []) {
  const items = eligibleCartItems.map((item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return {
      productId: item.productId,
      name: item.name,
      imageUrl: item.imageUrl || DEFAULT_PRODUCT_IMAGE,
      price,
      quantity,
      subtotal: price * quantity,
    };
  });

  const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0);

  return {
    userId,
    totalPrice,
    items,
  };
}

function getTimestampMillis(value) {
  if (!value) return 0;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (typeof value.toDate === "function") return value.toDate().getTime();
  if (value instanceof Date) return value.getTime();
  if (typeof value.seconds === "number") return value.seconds * 1000;
  const parsed = new Date(value).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function sortOrdersByDateDesc(orders = []) {
  return [...orders].sort(
    (a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)
  );
}

export function formatOrderDate(createdAt) {
  const millis = getTimestampMillis(createdAt);
  if (!millis) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(millis));
}
