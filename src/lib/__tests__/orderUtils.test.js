import { buildOrderPayload, sortOrdersByDateDesc, formatOrderDate } from "@/lib/orderUtils";

describe("orderUtils (OH-01..07)", () => {
  test("builds order payload with item snapshots, line totals, and grand total", () => {
    const cartItems = [
      {
        productId: "p1",
        name: "Mouse Wireless",
        imageUrl: "/images/default-product.png",
        price: 125000,
        quantity: 2,
      },
      {
        productId: "p2",
        name: "Mousepad XL",
        imageUrl: null,
        price: 75000,
        quantity: 1,
      },
    ];

    const order = buildOrderPayload("user-1", cartItems);
    expect(order.userId).toBe("user-1");
    expect(order.totalPrice).toBe(325000);
    expect(order.items).toHaveLength(2);
    expect(order.items[0].subtotal).toBe(250000);
    expect(order.items[1].subtotal).toBe(75000);
    expect(order.items[1].imageUrl).toBe("/images/default-product.png");
  });

  test("sorts orders newest first", () => {
    const orders = [
      { id: "ord-1", createdAt: new Date("2026-11-20T10:00:00Z") },
      { id: "ord-2", createdAt: new Date("2026-11-26T10:00:00Z") },
      { id: "ord-3", createdAt: { seconds: 1795400000 } },
    ];
    const sorted = sortOrdersByDateDesc(orders);
    expect(sorted[0].id).toBe("ord-2");
    expect(sorted[sorted.length - 1].id).toBe("ord-1");
  });

  test("formats order dates cleanly from Date or Firestore Timestamp", () => {
    expect(formatOrderDate(new Date("2026-11-26T12:00:00Z"))).toMatch(/2026/);
    expect(formatOrderDate({ toDate: () => new Date("2026-11-26T12:00:00Z") })).toMatch(/2026/);
    expect(formatOrderDate(null)).toBe("-");
  });
});
