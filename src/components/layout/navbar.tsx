"use client";

import Link from "next/link";
import { Bell, MessageCircle, PlusCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#7a4a21]/30 bg-[#f8efdf]/92 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group">
          <BrandLogo className="transition group-hover:opacity-90" />
        </Link>

        <div className="hidden flex-1 md:block">
          <div className="relative mx-auto max-w-md">
            <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#8d6037]" />
            <Input
              className="h-10 rounded-xl border-[#d7b48e] bg-[#fff8ec] pl-9 text-[#5a3218] placeholder:text-[#9a6f45]"
              placeholder="Search caravans, relics, and wares..."
            />
          </div>
        </div>

        <nav className="ml-auto hidden items-center gap-5 text-sm font-semibold text-[#7a4a21] lg:flex">
          <Link href="/marketplace" className="hover:text-[#4f2d14]">
            Marketplace
          </Link>
          <Link href="/chat" className="hover:text-[#4f2d14]">
            Chat
          </Link>
          <Link href="/dashboard" className="hover:text-[#4f2d14]">
            Dashboard
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-3">
          <Link href="/listings/new" className="hidden sm:block">
            <Button variant="secondary" size="sm" className="rounded-xl border border-[#d7b48e] bg-[#fff7ea] text-[#5a3218] shadow-sm hover:bg-[#f4e5ce]">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Listing
            </Button>
          </Link>
          <Link href="/notifications" className="rounded-xl p-2 text-[#7a4a21] hover:bg-[#f1ddbf] hover:text-[#4f2d14]">
            <Bell className="h-5 w-5" />
          </Link>
          <Link href="/chat" className="rounded-xl p-2 text-[#7a4a21] hover:bg-[#f1ddbf] hover:text-[#4f2d14]">
            <MessageCircle className="h-5 w-5" />
          </Link>
          <Link href="/listings/new" className="sm:hidden">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <PlusCircle className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}