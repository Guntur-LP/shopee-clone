"use client";

import { useRouter } from "next/navigation";
import { AuthTemplate } from "@/components/layouts";
import RouteGuard from "@/components/sections/RouteGuard/RouteGuard";
import RegisterForm from "@/components/sections/RegisterForm/RegisterForm";
import { registerUser } from "@/services/authService";
import { useAuth } from "@/hooks/useAuth";
import { getDashboardRouteForRole } from "@/lib/authGuard";

export default function RegisterPage() {
  const router = useRouter();
  const { setSessionRole } = useAuth();

  async function handleRegister({ role, email, password }) {
    const result = await registerUser({ role, email, password });
    setSessionRole(result.role);
    router.replace(getDashboardRouteForRole(result.role));
  }

  return (
    <RouteGuard>
      <AuthTemplate
        title="Daftar"
        subtitle="Buat akun baru sebagai Customer atau Seller dan langsung mulai."
      >
        <RegisterForm onSubmit={handleRegister} />
      </AuthTemplate>
    </RouteGuard>
  );
}
