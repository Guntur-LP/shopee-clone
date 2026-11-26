import { getDashboardRouteForRole, getRedirectForRoute } from "@/lib/authGuard";

describe("authGuard (AUTH-L-05, AUTH-R-07..08, Access Control Matrix)", () => {
  test("maps role to dashboard route", () => {
    expect(getDashboardRouteForRole("customer")).toBe("/dashboard");
    expect(getDashboardRouteForRole("seller")).toBe("/seller");
    expect(getDashboardRouteForRole(null)).toBe("/login");
  });

  test("redirects guest away from protected routes to /login", () => {
    expect(getRedirectForRoute("/dashboard", null)).toBe("/login");
    expect(getRedirectForRoute("/seller", null)).toBe("/login");
    expect(getRedirectForRoute("/cart", null)).toBe("/login");
    expect(getRedirectForRoute("/orders", null)).toBe("/login");
    expect(getRedirectForRoute("/products/abc", null)).toBe("/login");
    expect(getRedirectForRoute("/login", null)).toBeNull();
    expect(getRedirectForRoute("/register", null)).toBeNull();
  });

  test("enforces role boundaries for customer and seller", () => {
    expect(getRedirectForRoute("/login", "customer")).toBe("/dashboard");
    expect(getRedirectForRoute("/seller", "customer")).toBe("/dashboard");
    expect(getRedirectForRoute("/dashboard", "customer")).toBeNull();
    expect(getRedirectForRoute("/products/123", "customer")).toBeNull();
    expect(getRedirectForRoute("/cart", "customer")).toBeNull();
    expect(getRedirectForRoute("/orders", "customer")).toBeNull();

    expect(getRedirectForRoute("/login", "seller")).toBe("/seller");
    expect(getRedirectForRoute("/dashboard", "seller")).toBe("/seller");
    expect(getRedirectForRoute("/cart", "seller")).toBe("/seller");
    expect(getRedirectForRoute("/seller", "seller")).toBeNull();
  });
});
