import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapDbOrderToOrder } from "@/lib/orders";

export async function GET() {
  try {
    const orders = await db.order.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ orders: orders.map(mapDbOrderToOrder) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not fetch admin orders" }, { status: 500 });
  }
}
