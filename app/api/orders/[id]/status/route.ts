import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ORDER_STATUSES } from "@/lib/orders";
import type { OrderStatus } from "@/types";

const isValidForwardTransition = (current: OrderStatus, next: OrderStatus) => {
  const currentIndex = ORDER_STATUSES.indexOf(current);
  const nextIndex = ORDER_STATUSES.indexOf(next);
  return nextIndex === currentIndex || nextIndex === currentIndex + 1;
};

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const orderId = Number(id);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
    }

    const body = (await request.json()) as { status?: OrderStatus };
    if (!body.status || !ORDER_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const existingOrder = await db.order.findUnique({ where: { id: orderId } });
    if (!existingOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (!isValidForwardTransition(existingOrder.status, body.status)) {
      return NextResponse.json(
        { error: "Invalid status transition for this order" },
        { status: 400 },
      );
    }

    const order = await db.order.update({ where: { id: orderId }, data: { status: body.status } });
    return NextResponse.json({ id: order.id, status: order.status });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not update order status" }, { status: 500 });
  }
}
