"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { ORDER_STATUSES } from "@/lib/orders";
import type { OrderStatus } from "@/types";

type OrderStepperProps = { status: OrderStatus };

export default function OrderStepper({ status }: OrderStepperProps) {
  const activeIndex = ORDER_STATUSES.indexOf(status);

  return (
    <div className="grid gap-3 sm:grid-cols-5">
      {ORDER_STATUSES.map((step, index) => {
        const complete = index <= activeIndex;
        return (
          <motion.div key={step} initial={{ scale: 0.95, opacity: 0.7 }} animate={{ scale: complete ? 1 : 0.95, opacity: complete ? 1 : 0.6 }} transition={{ duration: 0.25 }} className={clsx("rounded-xl border px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide", complete ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-zinc-200 bg-zinc-50 text-zinc-500")}>
            {step.replaceAll("_", " ")}
          </motion.div>
        );
      })}
    </div>
  );
}
