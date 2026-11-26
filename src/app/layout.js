import { Geist } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shopee — Platform Belanja Online",
  description:
    "Platform belanja online dua peran (Customer & Seller) yang dibangun dengan Next.js dan Firebase.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={geistSans.variable}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
