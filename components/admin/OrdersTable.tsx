"use client";

import { useState } from "react";
import clsx from "clsx";
import { ORDER_STATUSES } from "@/lib/orders";
import type { Order, OrderStatus } from "@/types";
import Toast from "@/components/ui/Toast";

type OrdersTableProps = { initialOrders: Order[] };

export default function OrdersTable({ initialOrders }: OrdersTableProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | null>(null);

  const onStatusChange = async (orderId: number, nextStatus: OrderStatus) => {
    const previousOrder = orders.find((order) => order.id === orderId);
    if (!previousOrder || previousOrder.status === nextStatus) {
      return;
    }

    setFeedback(null);
    setFeedbackType(null);
    setUpdatingId(orderId);
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)),
    );

    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) {
        throw new Error("Failed to update order status");
      }
      setFeedback(`Order #${orderId} updated to ${nextStatus.replaceAll("_", " ")}.`);
      setFeedbackType("success");
    } catch (error) {
      console.error(error);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: previousOrder.status } : order,
        ),
      );
      setFeedback("Unable to update status right now. Please try again.");
      setFeedbackType("error");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      {feedback ? (
        <Toast
          type={feedbackType === "success" ? "success" : "error"}
          message={feedback}
          onClose={() => {
            setFeedback(null);
            setFeedbackType(null);
          }}
        />
      ) : null}
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-zinc-50 text-zinc-600">
          <tr><th className="px-4 py-3 font-medium">Order</th><th className="px-4 py-3 font-medium">Customer</th><th className="px-4 py-3 font-medium">Total</th><th className="px-4 py-3 font-medium">Status</th></tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-zinc-100">
              <td className="px-4 py-3">#{order.id}</td>
              <td className="px-4 py-3"><p className="font-medium text-zinc-900">{order.userName}</p><p className="text-xs text-zinc-500">{order.userEmail}</p></td>
              <td className="px-4 py-3">${order.totalPrice.toFixed(2)}</td>
              <td className="px-4 py-3">
                <select value={order.status} disabled={updatingId === order.id} onChange={(event) => onStatusChange(order.id, event.target.value as OrderStatus)} className={clsx("rounded-lg border border-zinc-300 px-2 py-1 text-xs uppercase", updatingId === order.id ? "opacity-60" : "") }>
                  {ORDER_STATUSES.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
