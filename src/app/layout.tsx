// src/app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // 1. Import komponen Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sekolah Mutiara Ibu",
  description: "Pendidikan Berkualitas di Bawah Naungan Yayasan Kasih Ibu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main> {/* Membungkus children dengan <main> adalah praktik yang baik */}
        <Footer /> {/* 2. Tambahkan Footer di sini */}
      </body>
    </html>
  );
}