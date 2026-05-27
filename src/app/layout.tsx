import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Plus } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta"
});

export const metadata: Metadata = {
  title: "ModernSilkRoad | AI-Powered Barter Marketplace",
  description: "Trade items directly, build trust, and discover fair swaps without money."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} antialiased`}>
        <Navbar />
        {children}

        <Link
          href="/listings/new"
          aria-label="Create new listing"
          className="fixed bottom-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:scale-105 hover:bg-slate-50 hover:text-slate-900"
        >
          <Plus className="h-5 w-5" />
        </Link>
      </body>
    </html>
  );
}