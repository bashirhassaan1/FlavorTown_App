"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

type CartDrawerProps = { isOpen: boolean; onClose: () => void };

const deliveryFee = 2.99;

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const grandTotal = Number((totalPrice + (items.length ? deliveryFee : 0)).toFixed(2));

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div className="fixed inset-0 z-40 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }}>
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <h2 className="text-lg font-semibold">Your Cart</h2>
              <button type="button" onClick={onClose} aria-label="Close cart"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {items.length === 0 ? <p className="text-sm text-zinc-500">Your cart is empty. Add a few dishes from the menu.</p> : items.map((item) => (
                <div key={item.id} className="rounded-xl border border-zinc-200 p-3">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-zinc-900">{item.name}</p>
                      <p className="text-sm text-zinc-500">${item.price.toFixed(2)}</p>
                    </div>
                    <button type="button" onClick={() => removeItem(item.id)} className="text-xs font-medium text-red-500">Remove</button>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-2 py-1">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4" /></button>
                    <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-zinc-200 px-5 py-4 text-sm">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex items-center justify-between"><span>Delivery</span><span>${items.length ? deliveryFee.toFixed(2) : "0.00"}</span></div>
              <div className="flex items-center justify-between text-base font-semibold"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
              <Link href="/checkout" className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 font-medium text-white transition hover:bg-zinc-800" onClick={onClose}>Go to Checkout</Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
