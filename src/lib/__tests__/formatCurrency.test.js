import { formatCurrency } from "@/lib/formatCurrency";

describe("formatCurrency", () => {
  test("formats IDR currency without decimals", () => {
    expect(formatCurrency(150000)).toMatch(/Rp\s?150\.000/);
    expect(formatCurrency(0)).toMatch(/Rp\s?0/);
  });

  test("handles invalid values gracefully", () => {
    expect(formatCurrency(null)).toMatch(/Rp\s?0/);
    expect(formatCurrency(NaN)).toMatch(/Rp\s?0/);
  });
});
