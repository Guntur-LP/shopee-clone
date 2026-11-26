import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import { DEFAULT_PRODUCT_IMAGE } from "@/constants";

export async function checkoutCart(uid) {
  const cartSnap = await getDocs(collection(db, "carts", uid, "items"));
  const rawCartItems = cartSnap.docs.map((item) => ({
    productId: item.id,
    quantity: Math.trunc(Number(item.data().quantity) || 0),
  }));

  if (rawCartItems.length === 0) {
    throw new Error("Keranjang belanja masih kosong.");
  }

  return runTransaction(db, async (transaction) => {
    const productRefs = rawCartItems.map((item) =>
      doc(db, "products", item.productId)
    );
    const productSnaps = await Promise.all(
      productRefs.map((ref) => transaction.get(ref))
    );

    const snapshotItems = [];
    const stockUpdates = [];

    for (let i = 0; i < rawCartItems.length; i += 1) {
      const cartItem = rawCartItems[i];
      const prodSnap = productSnaps[i];

      if (!prodSnap.exists()) {
        throw new Error(
          "Ada produk di keranjang yang sudah tidak tersedia. Hapus produk tersebut sebelum membeli."
        );
      }

      const product = prodSnap.data();
      const currentStock = Math.trunc(Number(product.stock) || 0);

      if (cartItem.quantity <= 0 || currentStock < cartItem.quantity) {
        throw new Error(
          `Stok "${product.name}" tidak mencukupi (sisa ${currentStock}). Sesuaikan jumlah di keranjang.`
        );
      }

      const price = Number(product.price) || 0;
      const subtotal = price * cartItem.quantity;

      snapshotItems.push({
        productId: cartItem.productId,
        name: product.name,
        imageUrl: product.imageUrl || DEFAULT_PRODUCT_IMAGE,
        price,
        quantity: cartItem.quantity,
        subtotal,
      });

      stockUpdates.push({
        ref: productRefs[i],
        newStock: currentStock - cartItem.quantity,
      });
    }

    const totalPrice = snapshotItems.reduce((sum, item) => sum + item.subtotal, 0);

    for (const update of stockUpdates) {
      transaction.update(update.ref, { stock: update.newStock });
    }

    const orderRef = doc(collection(db, "orders"));
    transaction.set(orderRef, {
      userId: uid,
      createdAt: serverTimestamp(),
      totalPrice,
      items: snapshotItems,
    });

    for (const cartItem of rawCartItems) {
      transaction.delete(doc(db, "carts", uid, "items", cartItem.productId));
    }

    return {
      id: orderRef.id,
      userId: uid,
      totalPrice,
      items: snapshotItems,
    };
  });
}

export async function getUserOrders(uid) {
  const q = query(
    collection(db, "orders"),
    where("userId", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}
