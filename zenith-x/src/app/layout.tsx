import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zenith X — Precision Redefined",
  description:
    "Discover the Zenith X El Primero movement. Swiss precision engineering with 36,000 vibrations per hour. Experience haute horlogerie reimagined.",
  keywords: ["Zenith", "El Primero", "luxury watch", "Swiss movement", "horology"],
  openGraph: {
    title: "Zenith X — Precision Redefined",
    description: "Swiss precision engineering with 36,000 vibrations per hour.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
