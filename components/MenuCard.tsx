"use client";

import Image from "next/image";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import type { MenuItem } from "@/types";

type MenuCardProps = { item: MenuItem };

export default function MenuCard({ item }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.article whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 320, damping: 22 }} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="relative h-44 w-full">
        <Image src={item.imageURL} alt={item.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold text-zinc-900">{item.name}</h3>
          <span className="text-sm font-semibold text-zinc-700">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-zinc-600">{item.description}</p>
        <button type="button" disabled={!item.isAvailable} onClick={() => addItem(item)} className={clsx("inline-flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition", item.isAvailable ? "bg-zinc-900 text-white hover:bg-zinc-800" : "cursor-not-allowed bg-zinc-200 text-zinc-500")}>
          <Plus className="h-4 w-4" />
          {item.isAvailable ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </motion.article>
  );
}
