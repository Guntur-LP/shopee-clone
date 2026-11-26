"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getRedirectForRoute } from "@/lib/authGuard";
import { Spinner } from "@/components/ui";
import styles from "./RouteGuard.module.css";

export default function RouteGuard({ children }) {
  const { role, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const redirectTarget = loading ? null : getRedirectForRoute(pathname, role);

  useEffect(() => {
    if (!loading && redirectTarget && redirectTarget !== pathname) {
      router.replace(redirectTarget);
    }
  }, [loading, redirectTarget, pathname, router]);

  if (loading || (redirectTarget && redirectTarget !== pathname)) {
    return (
      <div className={styles.loadingScreen}>
        <Spinner size="lg" label="Memeriksa sesi akun..." />
      </div>
    );
  }

  return children;
}
