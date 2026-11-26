import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "@/services/firebase";

const PRODUCTS_COLLECTION = "products";

export async function createProduct({
  name,
  description,
  price,
  stock,
  category,
  imageUrl = null,
  sellerId,
}) {
  const payload = {
    name: String(name).trim(),
    description: String(description).trim(),
    price: Number(price),
    stock: Math.trunc(Number(stock)),
    category,
    imageUrl: imageUrl && String(imageUrl).trim() ? String(imageUrl).trim() : null,
    sellerId,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), payload);
  return {
    id: docRef.id,
    ...payload,
    createdAt: new Date(),
  };
}

export async function getSellerProducts(sellerId) {
  const q = query(
    collection(db, PRODUCTS_COLLECTION),
    where("sellerId", "==", sellerId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function getAllProducts() {
  const q = query(
    collection(db, PRODUCTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function getProductById(productId) {
  const snap = await getDoc(doc(db, PRODUCTS_COLLECTION, productId));
  if (!snap.exists()) return null;
  return {
    id: snap.id,
    ...snap.data(),
  };
}

export async function getProductsByIds(productIds = []) {
  const uniqueIds = [...new Set(productIds.filter(Boolean))];
  const entries = await Promise.all(
    uniqueIds.map(async (id) => {
      const product = await getProductById(id);
      return [id, product];
    })
  );

  const map = {};
  for (const [id, product] of entries) {
    if (product) map[id] = product;
  }
  return map;
}

export async function deleteProductsBatch(productIds = []) {
  if (!productIds.length) return;
  const batch = writeBatch(db);
  for (const id of productIds) {
    batch.delete(doc(db, PRODUCTS_COLLECTION, id));
  }
  await batch.commit();
}
