"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import OrderStepper from "@/components/OrderStepper";
import type { Order } from "@/types";

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";
  const [email, setEmail] = useState(initialEmail);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latestOrder = useMemo(() => orders[0] ?? null, [orders]);

  const fetchOrdersByEmail = async (targetEmail: string) => {
    if (!targetEmail.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/orders?email=${encodeURIComponent(targetEmail)}`);
      if (!response.ok) throw new Error("Unable to fetch orders");
      const data = (await response.json()) as { orders: Order[] };
      setOrders(data.orders);
    } catch (fetchError) {
      console.error(fetchError);
      setError("Could not load your orders right now.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrders = async (event?: FormEvent) => {
    event?.preventDefault();
    await fetchOrdersByEmail(email);
  };

  useEffect(() => {
    if (!initialEmail.trim()) return;
    setEmail(initialEmail);
    void fetchOrdersByEmail(initialEmail);
  }, [initialEmail]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Track your order</h1>
        <p className="text-sm text-zinc-600">Enter your email to fetch your latest order status.</p>
      </div>
      <form onSubmit={fetchOrders} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-zinc-300 px-3 py-2 sm:max-w-sm"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {isLoading ? "Loading..." : "Get Orders"}
        </button>
      </form>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {!isLoading && !error && email.trim() && orders.length === 0 ? (
        <p className="text-sm text-zinc-600">No orders found for this email yet.</p>
      ) : null}
      {latestOrder ? (
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Order #{latestOrder.id}</h2>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs uppercase text-zinc-700">
              {latestOrder.status.replaceAll("_", " ")}
            </span>
          </div>
          <OrderStepper status={latestOrder.status} />
          <div className="text-sm text-zinc-600">
            <p>{latestOrder.address}</p>
            <p className="mt-1">Total: ${latestOrder.totalPrice.toFixed(2)}</p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
