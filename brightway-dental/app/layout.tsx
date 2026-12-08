import type { Metadata, Viewport } from "next";
import { Sora, Figtree } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-sora" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-figtree" });

export const metadata: Metadata = { title: "Brightway Dental" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
