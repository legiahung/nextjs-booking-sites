import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/menu";

const archivo = Archivo({
  weight: ["400", "600", "700", "900"],
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = { title: "Ember Hill Coffee" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={SITE.htmlLang} className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
