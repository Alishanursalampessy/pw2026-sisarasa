import { Fraunces, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: { default: "Sisarasa — Toko Roti", template: "%s · Sisarasa" },
  description: "Toko roti online dengan Promo Roti Pagi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col pb-20 md:pb-0">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-10">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
