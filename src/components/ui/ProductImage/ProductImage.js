"use client";

import { useState } from "react";
import { DEFAULT_PRODUCT_IMAGE } from "@/constants";
import { resolveProductImage } from "@/lib/imageUtils";
import styles from "./ProductImage.module.css";

export default function ProductImage({
  src,
  alt = "Foto produk",
  zoomable = false,
  className = "",
}) {
  const resolved = resolveProductImage(src);
  const [failedSrc, setFailedSrc] = useState(null);
  const displaySrc = failedSrc === resolved ? DEFAULT_PRODUCT_IMAGE : resolved;

  return (
    <div
      className={[styles.frame, zoomable ? styles.zoomable : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={displaySrc}
        alt={alt}
        className={styles.img}
        loading="lazy"
        onError={() => {
          if (displaySrc !== DEFAULT_PRODUCT_IMAGE) {
            setFailedSrc(resolved);
          }
        }}
      />
    </div>
  );
}
