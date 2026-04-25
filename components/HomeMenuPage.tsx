"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import CategoryTabs from "@/components/CategoryTabs";
import MenuGrid from "@/components/MenuGrid";
import type { MenuCategory, MenuItem } from "@/types";

type HomeMenuPageProps = { items: MenuItem[]; categories: MenuCategory[] };

export default function HomeMenuPage({ items, categories }: HomeMenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(categories[0]);
  const filteredItems = useMemo(() => items.filter((item) => item.category === activeCategory), [items, activeCategory]);

  return (
    <div className="space-y-8">
      <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="rounded-3xl bg-zinc-900 p-6 text-white sm:p-8">
        <p className="mb-2 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-wide">Fresh and fast delivery</p>
        <h1 className="text-3xl font-bold sm:text-4xl">FlavorTown Kitchen</h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-200 sm:text-base">Build your order in seconds. Choose from chef-crafted burgers, pizzas, drinks, and desserts delivered hot.</p>
      </motion.section>
      <section>
        <CategoryTabs categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />
        <MenuGrid items={filteredItems} />
      </section>
    </div>
  );
}
