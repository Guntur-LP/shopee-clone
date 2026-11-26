import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/services/firebase";

export function mapFirebaseAuthError(error) {
  const code = error?.code || "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email belum terdaftar atau password salah.";
    case "auth/email-already-in-use":
      return "Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.";
    case "auth/invalid-email":
      return "Format email tidak valid.";
    case "auth/weak-password":
      return "Password terlalu lemah (minimal 6 karakter).";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan. Silakan coba beberapa saat lagi.";
    case "auth/network-request-failed":
      return "Koneksi internet bermasalah. Periksa jaringan Anda.";
    default:
      return error?.message || "Terjadi kesalahan saat memproses autentikasi.";
  }
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return { uid, ...snap.data() };
}

export async function loginUser({ email, password }) {
  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    const profile = await getUserProfile(credential.user.uid);
    if (!profile?.role) {
      throw new Error("Profil akun tidak ditemukan di database.");
    }
    return { user: credential.user, role: profile.role };
  } catch (error) {
    throw new Error(mapFirebaseAuthError(error));
  }
}

export async function registerUser({ email, password, role }) {
  try {
    const trimmedEmail = email.trim();
    const credential = await createUserWithEmailAndPassword(
      auth,
      trimmedEmail,
      password
    );

    const userDocRef = doc(db, "users", credential.user.uid);
    await setDoc(userDocRef, {
      email: credential.user.email || trimmedEmail,
      role,
      createdAt: serverTimestamp(),
    });

    return { user: credential.user, role };
  } catch (error) {
    throw new Error(mapFirebaseAuthError(error));
  }
}

export async function logoutUser() {
  await signOut(auth);
}
