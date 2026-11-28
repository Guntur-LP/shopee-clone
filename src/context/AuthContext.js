"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/services/firebase";
import { getUserProfile, logoutUser } from "@/services/authService";
import { getCartItems } from "@/services/cartService";
import { USER_ROLES } from "@/constants";

export const AuthContext = createContext({
  user: null,
  role: null,
  loading: true,
  cartCount: 0,
  setSessionRole: () => {},
  refreshCartCount: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));
  const [cartCount, setCartCount] = useState(0);

  const refreshCartCount = useCallback(async (uidOverride, roleOverride) => {
    const targetUid = uidOverride ?? auth?.currentUser?.uid;
    const targetRole = roleOverride ?? role;
    if (!targetUid || targetRole !== USER_ROLES.CUSTOMER) {
      setCartCount(0);
      return;
    }
    try {
      const items = await getCartItems(targetUid);
      const count = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
      setCartCount(count);
    } catch {
      setCartCount(0);
    }
  }, [role]);

  useEffect(() => {
    if (!auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setRole(null);
        setCartCount(0);
        setLoading(false);
        return;
      }

      setUser(firebaseUser);
      try {
        const profile = await getUserProfile(firebaseUser.uid);
        const resolvedRole = profile?.role || null;
        setRole(resolvedRole);
        if (resolvedRole === USER_ROLES.CUSTOMER) {
          const items = await getCartItems(firebaseUser.uid);
          const count = items.reduce(
            (sum, item) => sum + (Number(item.quantity) || 0),
            0
          );
          setCartCount(count);
        } else {
          setCartCount(0);
        }
      } catch {
        setRole(null);
        setCartCount(0);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const setSessionRole = useCallback((nextRole) => {
    setRole(nextRole);
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
    setRole(null);
    setCartCount(0);
  }, []);

  const value = useMemo(
    () => ({
      user,
      role,
      loading,
      cartCount,
      setSessionRole,
      refreshCartCount,
      logout,
    }),
    [user, role, loading, cartCount, setSessionRole, refreshCartCount, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
