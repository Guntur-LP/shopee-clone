"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, IconEye, IconEyeOff, Input } from "@/components/ui";
import { FormField, Toast } from "@/components/common";
import { validateLoginForm } from "@/lib/validators";
import styles from "./LoginForm.module.css";

export default function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validation = validateLoginForm({ email, password });
    setErrors(validation.errors);
    if (!validation.isValid) return;

    setSubmitting(true);
    try {
      await onSubmit({ email: email.trim(), password });
    } catch (err) {
      setServerError(err.message || "Gagal masuk ke akun.");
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

      <FormField id="login-email" label="Email" required error={errors.email}>
        <Input
          id="login-email"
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
        id="login-password"
        label="Password"
        required
        error={errors.password}
      >
        <div className={styles.passwordWrap}>
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Masukkan password"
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

      <Button type="submit" fullWidth isLoading={submitting}>
        Masuk Akun
      </Button>

      <div className={styles.divider}>
        <span>atau</span>
      </div>

      <p className={styles.footerText}>
        Baru di Shopee?{" "}
        <Link href="/register" className={styles.link}>
          Daftar sekarang
        </Link>
      </p>
    </form>
  );
}
