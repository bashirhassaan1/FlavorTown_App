import type { CartItem, Order, OrderStatus } from "@/types";

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "out_for_delivery",
  "delivered",
];

type DbOrderShape = {
  id: number;
  userName: string;
  userEmail: string;
  items: unknown;
  totalPrice: number;
  status: OrderStatus;
  address: string;
  createdAt: Date;
};

export const mapDbOrderToOrder = (order: DbOrderShape): Order => ({
  id: order.id,
  userName: order.userName,
  userEmail: order.userEmail,
  items: (order.items as CartItem[]) ?? [],
  totalPrice: Number(order.totalPrice),
  status: order.status,
  address: order.address,
  createdAt: order.createdAt.toISOString(),
});
