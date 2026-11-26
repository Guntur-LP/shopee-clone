"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, IconEye, IconEyeOff, Input } from "@/components/ui";
import { FormField, RoleSelector, Toast } from "@/components/common";
import { validateRegisterForm } from "@/lib/validators";
import styles from "./RegisterForm.module.css";

export default function RegisterForm({ onSubmit }) {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validation = validateRegisterForm({
      role,
      email,
      password,
      confirmPassword,
    });
    setErrors(validation.errors);
    if (!validation.isValid) return;

    setSubmitting(true);
    try {
      await onSubmit({ role, email: email.trim(), password });
    } catch (err) {
      setServerError(err.message || "Gagal mendaftarkan akun.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {serverError && (
        <Toast
          type="error"
          message={serverError}
          onClose={() => setServerError("")}
        />
      )}

      <FormField id="register-role" label="Daftar Sebagai" required error={errors.role}>
        <RoleSelector
          value={role}
          hasError={Boolean(errors.role)}
          onChange={(nextRole) => {
            setRole(nextRole);
            if (errors.role) setErrors((prev) => ({ ...prev, role: "" }));
          }}
        />
      </FormField>

      <FormField id="register-email" label="Email" required error={errors.email}>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="contoh@email.com"
          value={email}
          hasError={Boolean(errors.email)}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
          }}
        />
      </FormField>

      <FormField
        id="register-password"
        label="Password"
        required
        hint="Minimal 6 karakter."
        error={errors.password}
      >
        <div className={styles.passwordWrap}>
          <Input
            id="register-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Minimal 6 karakter"
            value={password}
            hasError={Boolean(errors.password)}
            className={styles.passwordInput}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
            }}
          />
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
          >
            {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
          </button>
        </div>
      </FormField>

      <FormField
        id="register-confirm-password"
        label="Konfirmasi Password"
        required
        error={errors.confirmPassword}
      >
        <div className={styles.passwordWrap}>
          <Input
            id="register-confirm-password"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Ulangi password"
            value={confirmPassword}
            hasError={Boolean(errors.confirmPassword)}
            className={styles.passwordInput}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: "" }));
              }
            }}
          />
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? "Sembunyikan konfirmasi password" : "Lihat konfirmasi password"}
          >
            {showConfirm ? <IconEyeOff size={18} /> : <IconEye size={18} />}
          </button>
        </div>
      </FormField>

      <Button type="submit" fullWidth isLoading={submitting}>
        Daftar Akun
      </Button>

      <p className={styles.footerText}>
        Sudah punya akun?{" "}
        <Link href="/login" className={styles.link}>
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}
