import {
  resolveProductImage,
  validateImageFile,
  isBase64WithinLimit,
} from "@/lib/imageUtils";
import { DEFAULT_PRODUCT_IMAGE, MAX_IMAGE_BASE64_BYTES } from "@/constants";

describe("imageUtils (SEL-A-02)", () => {
  test("falls back to default product image when url is empty or null", () => {
    expect(resolveProductImage(null)).toBe(DEFAULT_PRODUCT_IMAGE);
    expect(resolveProductImage("")).toBe(DEFAULT_PRODUCT_IMAGE);
    expect(resolveProductImage("   ")).toBe(DEFAULT_PRODUCT_IMAGE);
    expect(resolveProductImage("data:image/jpeg;base64,abc")).toBe("data:image/jpeg;base64,abc");
  });

  test("validates image file MIME type", () => {
    expect(validateImageFile({ type: "image/jpeg", size: 100000 }).isValid).toBe(true);
    expect(validateImageFile({ type: "image/png", size: 100000 }).isValid).toBe(true);
    expect(validateImageFile({ type: "application/pdf", size: 100000 }).isValid).toBe(false);
    expect(validateImageFile({ type: "image/jpeg", size: 15 * 1024 * 1024 }).isValid).toBe(false);
  });

  test("checks Base64 string size limit", () => {
    const small = "data:image/jpeg;base64," + "a".repeat(100);
    const tooLarge = "data:image/jpeg;base64," + "a".repeat(MAX_IMAGE_BASE64_BYTES + 10);
    expect(isBase64WithinLimit(small)).toBe(true);
    expect(isBase64WithinLimit(tooLarge)).toBe(false);
  });
});
