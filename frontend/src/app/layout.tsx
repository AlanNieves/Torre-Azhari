// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/shared/layout/Navbar";
import Footer from "@/shared/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const baskervville = localFont({
  src: [
    {
      path: "../../public/fonts/Baskervville-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Baskervville-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#1e1e1e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: "Azhari Desarrollos | Desarrollos Inmobiliarios en Aguascalientes",
  description: "Desarrollos inmobiliarios que combinan lujo, ubicación y plusvalía.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} ${baskervville.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="min-h-screen bg-[#1e1e1e] text-white antialiased font-serif" suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

