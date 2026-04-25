"use client";

import Link from "next/link";
import clsx from "clsx";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

type NavbarProps = { onOpenCart: () => void };

export default function Navbar({ onOpenCart }: NavbarProps) {
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900">FlavorTown</Link>
        <nav className="flex items-center gap-3 text-sm font-medium text-zinc-600">
          <Link href="/orders" className="transition-colors hover:text-zinc-900">Orders</Link>
          <button type="button" onClick={onOpenCart} className="relative rounded-full border border-zinc-200 p-2 transition-colors hover:bg-zinc-100" aria-label="Open cart">
            <ShoppingCart className="h-5 w-5" />
            <span className={clsx("absolute -right-2 -top-2 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none text-white", totalItems === 0 ? "bg-zinc-300" : "bg-zinc-900")}>{totalItems}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
