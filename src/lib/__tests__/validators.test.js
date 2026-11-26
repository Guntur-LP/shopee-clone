import {
  isValidEmail,
  validateLoginForm,
  validateRegisterForm,
  validateProductForm,
} from "@/lib/validators";

describe("isValidEmail", () => {
  test("accepts standard email formats", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("seller.one+shop@sub.domain.co.id")).toBe(true);
  });

  test("rejects empty or invalid email formats", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("user@domain")).toBe(false);
    expect(isValidEmail("@domain.com")).toBe(false);
  });
});

describe("validateLoginForm (AUTH-L-01..03)", () => {
  test("fails when email or password is empty", () => {
    const result = validateLoginForm({ email: "", password: "" });
    expect(result.isValid).toBe(false);
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.password).toBeTruthy();
  });

  test("fails when email format is invalid", () => {
    const result = validateLoginForm({ email: "invalid-email", password: "secret" });
    expect(result.isValid).toBe(false);
    expect(result.errors.email).toMatch(/valid/i);
    expect(result.errors.password).toBeUndefined();
  });

  test("passes with valid email and non-empty password", () => {
    const result = validateLoginForm({ email: "buyer@shopee.test", password: "password123" });
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });
});

describe("validateRegisterForm (AUTH-R-01..05)", () => {
  test("requires role selection between customer and seller", () => {
    const result = validateRegisterForm({
      role: "",
      email: "user@test.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.isValid).toBe(false);
    expect(result.errors.role).toBeTruthy();
  });

  test("rejects invalid role values", () => {
    const result = validateRegisterForm({
      role: "admin",
      email: "user@test.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.isValid).toBe(false);
    expect(result.errors.role).toBeTruthy();
  });

  test("requires password minimum 6 chars and matching confirmPassword", () => {
    const shortPass = validateRegisterForm({
      role: "customer",
      email: "user@test.com",
      password: "123",
      confirmPassword: "123",
    });
    expect(shortPass.isValid).toBe(false);
    expect(shortPass.errors.password).toBeTruthy();

    const mismatch = validateRegisterForm({
      role: "seller",
      email: "seller@test.com",
      password: "password123",
      confirmPassword: "password456",
    });
    expect(mismatch.isValid).toBe(false);
    expect(mismatch.errors.confirmPassword).toBeTruthy();
  });

  test("passes with valid customer or seller registration", () => {
    const result = validateRegisterForm({
      role: "seller",
      email: "seller@test.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });
});

describe("validateProductForm (SEL-A-01, SEL-A-03..06)", () => {
  const validProduct = {
    name: "Kemeja Katun",
    stock: 10,
    price: 150000,
    category: "Fashion Pria",
    description: "Kemeja katun adem nyaman dipakai harian.",
  };

  test("rejects product name with 5 or fewer characters after trim", () => {
    expect(validateProductForm({ ...validProduct, name: "Baju" }).isValid).toBe(false);
    expect(validateProductForm({ ...validProduct, name: "12345" }).isValid).toBe(false);
    expect(validateProductForm({ ...validProduct, name: "  12345  " }).isValid).toBe(false);
    expect(validateProductForm({ ...validProduct, name: "123456" }).isValid).toBe(true);
  });

  test("rejects stock <= 0 or non-integer", () => {
    expect(validateProductForm({ ...validProduct, stock: 0 }).errors.stock).toBeTruthy();
    expect(validateProductForm({ ...validProduct, stock: -3 }).errors.stock).toBeTruthy();
    expect(validateProductForm({ ...validProduct, stock: 2.5 }).errors.stock).toBeTruthy();
  });

  test("rejects price <= 0", () => {
    expect(validateProductForm({ ...validProduct, price: 0 }).errors.price).toBeTruthy();
    expect(validateProductForm({ ...validProduct, price: -100 }).errors.price).toBeTruthy();
  });

  test("requires valid category and non-empty description", () => {
    const res = validateProductForm({ ...validProduct, category: "", description: "   " });
    expect(res.isValid).toBe(false);
    expect(res.errors.category).toBeTruthy();
    expect(res.errors.description).toBeTruthy();
  });

  test("passes when all fields are valid", () => {
    const res = validateProductForm(validProduct);
    expect(res.isValid).toBe(true);
    expect(res.errors).toEqual({});
  });
});
