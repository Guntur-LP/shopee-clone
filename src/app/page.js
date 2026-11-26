"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getDashboardRouteForRole } from "@/lib/authGuard";
import { Spinner } from "@/components/ui";

export default function HomePage() {
  const { role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      router.replace(getDashboardRouteForRole(role));
    }
  }, [loading, role, router]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Spinner size="lg" label="Mengarahkan halaman..." />
    </div>
  );
}
