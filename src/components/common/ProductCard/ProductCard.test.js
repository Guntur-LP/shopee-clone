import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";

describe("ProductCard component (CUS-P-01, CUS-P-02)", () => {
  test("displays product name, image, price, and links to product detail page", () => {
    render(
      <ProductCard
        product={{
          id: "abc-123",
          name: "Headset Bluetooth Studio",
          price: 299000,
          stock: 8,
          imageUrl: null,
        }}
      />
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/products/abc-123");
    expect(screen.getByText("Headset Bluetooth Studio")).toBeInTheDocument();
    expect(screen.getByText(/Rp\s?299\.000/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Headset Bluetooth Studio" })).toHaveAttribute(
      "src",
      "/images/default-product.png"
    );
  });
});
