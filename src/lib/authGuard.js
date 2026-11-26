import { USER_ROLES } from "@/constants";

const GUEST_ONLY_ROUTES = ["/login", "/register"];
const SELLER_ROUTES = ["/seller"];
const CUSTOMER_ROUTES = ["/dashboard", "/products", "/cart", "/orders"];

export function getDashboardRouteForRole(role) {
  if (role === USER_ROLES.CUSTOMER) return "/dashboard";
  if (role === USER_ROLES.SELLER) return "/seller";
  return "/login";
}

function matchesPrefix(pathname, prefixes) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function getRedirectForRoute(pathname, role) {
  if (!pathname) return null;

  if (pathname === "/") {
    return getDashboardRouteForRole(role);
  }

  const isGuestRoute = matchesPrefix(pathname, GUEST_ONLY_ROUTES);
  const isSellerRoute = matchesPrefix(pathname, SELLER_ROUTES);
  const isCustomerRoute = matchesPrefix(pathname, CUSTOMER_ROUTES);

  if (!role) {
    if (isGuestRoute) return null;
    if (isSellerRoute || isCustomerRoute) return "/login";
    return null;
  }

  if (isGuestRoute) {
    return getDashboardRouteForRole(role);
  }

  if (isSellerRoute && role !== USER_ROLES.SELLER) {
    return getDashboardRouteForRole(role);
  }

  if (isCustomerRoute && role !== USER_ROLES.CUSTOMER) {
    return getDashboardRouteForRole(role);
  }

  return null;
}
