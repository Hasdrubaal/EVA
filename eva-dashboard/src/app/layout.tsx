import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EVA Coin Transparency Dashboard",
  description: "Real-time liquidity pool data and analytics for EVA token across Uniswap and PancakeSwap",
  keywords: ["EVA", "cryptocurrency", "DeFi", "liquidity pools", "dashboard"],
  authors: [{ name: "EVA Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main className="relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
