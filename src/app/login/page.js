"use client";

import { useRouter } from "next/navigation";
import { AuthTemplate } from "@/components/layouts";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import LoginForm from "@/components/sections/LoginForm/LoginForm";
import { loginUser } from "@/services/authService";
import { useAuth } from "@/hooks/useAuth";
import { getDashboardRouteForRole } from "@/lib/authGuard";

export default function LoginPage() {
  const router = useRouter();
  const { setSessionRole, refreshCartCount } = useAuth();

  async function handleLogin({ email, password }) {
    const { user, role } = await loginUser({ email, password });
    setSessionRole(role);
    await refreshCartCount(user.uid, role);
    router.replace(getDashboardRouteForRole(role));
  }

  return (
    <RouteGuard>
      <AuthTemplate
        title="Masuk"
        subtitle="Masuk dengan email dan password akun Shopee Anda."
      >
        <LoginForm onSubmit={handleLogin} />
      </AuthTemplate>
    </RouteGuard>
  );
}
