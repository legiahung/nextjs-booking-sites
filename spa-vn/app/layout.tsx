import type { Metadata } from "next";
import { Lora, Mulish } from "next/font/google";
import "./globals.css";

const display = Lora({ weight: "400", subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-display", display: "swap" });
const mulish = Mulish({ weight: ["400", "600", "700"], subsets: ["latin", "vietnamese"], variable: "--font-mulish", display: "swap" });

export const metadata: Metadata = { title: "Salt & Lotus Spa" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${mulish.variable}`}>
      <body>{children}</body>
    </html>
  );
}
