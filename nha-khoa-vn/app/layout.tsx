import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Sora and Figtree have no Vietnamese glyphs; these two do and keep the same rounded, geometric feel
const sora = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["600", "700"], display: "swap", variable: "--font-sora" });
const figtree = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"], weight: ["400", "600", "700"], display: "swap", variable: "--font-figtree" });

export const metadata: Metadata = { title: "Nha khoa Brightway" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sora.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
