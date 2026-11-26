import styles from "./ErrorText.module.css";

export default function ErrorText({ children, id, className = "" }) {
  if (!children) return null;
  return (
    <p
      id={id}
      role="alert"
      className={[styles.error, className].filter(Boolean).join(" ")}
    >
      {children}
    </p>
  );
}
