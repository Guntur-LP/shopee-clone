import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import { validateAddToCart } from "@/lib/cartUtils";

function cartItemsCollection(uid) {
  return collection(db, "carts", uid, "items");
}

function cartItemDoc(uid, productId) {
  return doc(db, "carts", uid, "items", productId);
}

export async function getCartItems(uid) {
  const snapshot = await getDocs(cartItemsCollection(uid));
  return snapshot.docs.map((item) => ({
    productId: item.id,
    ...item.data(),
  }));
}

export async function getCartItem(uid, productId) {
  const snap = await getDoc(cartItemDoc(uid, productId));
  if (!snap.exists()) return null;
  return { productId: snap.id, ...snap.data() };
}

export async function setCartItemQuantity(uid, productId, quantity) {
  const qty = Math.trunc(Number(quantity));
  if (qty <= 0) {
    await deleteDoc(cartItemDoc(uid, productId));
    return null;
  }

  const payload = {
    productId,
    quantity: qty,
    addedAt: serverTimestamp(),
  };

  await setDoc(cartItemDoc(uid, productId), payload);
  return { productId, quantity: qty };
}

export async function addProductToCart(uid, productId, quantity, availableStock) {
  const existing = await getCartItem(uid, productId);
  const existingQty = existing ? Number(existing.quantity) || 0 : 0;

  const validation = validateAddToCart({
    quantity,
    stock: availableStock,
    existingQty,
  });

  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  return setCartItemQuantity(uid, productId, existingQty + Math.trunc(Number(quantity)));
}

export async function removeCartItem(uid, productId) {
  await deleteDoc(cartItemDoc(uid, productId));
}
