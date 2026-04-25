"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import type { MenuCategory } from "@/types";

type CategoryTabsProps = {
  categories: MenuCategory[];
  activeCategory: MenuCategory;
  onChange: (category: MenuCategory) => void;
};

export default function CategoryTabs({ categories, activeCategory, onChange }: CategoryTabsProps) {
  return (
    <div className="mb-6 flex overflow-x-auto border-b border-zinc-200 pb-2">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button key={category} type="button" onClick={() => onChange(category)} className={clsx("relative mr-2 rounded-full px-4 py-2 text-sm font-medium transition-colors", isActive ? "text-zinc-900" : "text-zinc-500 hover:text-zinc-800")}>
            {category}
            {isActive ? <motion.span layoutId="active-category" className="absolute inset-x-2 -bottom-1 h-0.5 rounded bg-zinc-900" transition={{ type: "spring", stiffness: 450, damping: 35 }} /> : null}
          </button>
        );
      })}
    </div>
  );
}
