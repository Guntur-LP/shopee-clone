"use client";

import { Label, ErrorText } from "@/components/ui";
import styles from "./FormField.module.css";

export default function FormField({
  id,
  label,
  required = false,
  error = "",
  hint = "",
  children,
}) {
  return (
    <div className={styles.field}>
      {label && (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      )}
      {children}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
      <ErrorText id={id ? `${id}-error` : undefined}>{error}</ErrorText>
    </div>
  );
}
