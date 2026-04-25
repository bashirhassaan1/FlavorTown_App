import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { mapDbOrderToOrder } from "@/lib/orders";
import type { CartItem } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isCartItemsArray = (items: unknown): items is CartItem[] =>
  Array.isArray(items) &&
  items.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.price === "number" &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      typeof item.quantity === "number" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0,
  );

const sanitizeText = (value: string | undefined) => value?.trim() ?? "";

const calculateItemsTotal = (items: CartItem[]) =>
  Number(items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2));

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      userName?: string;
      userEmail?: string;
      address?: string;
      items?: unknown;
      totalPrice?: number;
    };

    const userName = sanitizeText(body.userName);
    const userEmail = sanitizeText(body.userEmail).toLowerCase();
    const address = sanitizeText(body.address);

    if (!userName || !userEmail || !address || !isCartItemsArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    if (userName.length < 2 || address.length < 8 || !EMAIL_REGEX.test(userEmail)) {
      return NextResponse.json({ error: "Invalid customer details" }, { status: 400 });
    }

    const computedTotal = calculateItemsTotal(body.items);
    const submittedTotal = Number(body.totalPrice);
    if (!Number.isFinite(submittedTotal) || Math.abs(computedTotal - submittedTotal) > 0.01) {
      return NextResponse.json({ error: "Invalid total price" }, { status: 400 });
    }

    const order = await db.order.create({
      data: {
        userName,
        userEmail,
        address,
        items: body.items as unknown as Prisma.InputJsonValue,
        totalPrice: computedTotal,
      },
    });
    return NextResponse.json({ id: order.id }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not create order" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const email = sanitizeText(request.nextUrl.searchParams.get("email") ?? "").toLowerCase();
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
    }
    const orders = await db.order.findMany({
      where: { userEmail: email },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders: orders.map(mapDbOrderToOrder) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not fetch orders" }, { status: 500 });
  }
}
