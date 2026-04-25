import OrdersTable from "@/components/admin/OrdersTable";
import MenuManager from "@/components/admin/MenuManager";
import { db } from "@/lib/db";
import { menuItems } from "@/lib/menu";
import { mapDbOrderToOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const orders = await db.order.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-zinc-600">Manage incoming orders and track their status.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Orders</h2>
        <OrdersTable initialOrders={orders.map(mapDbOrderToOrder)} />
      </section>
      <MenuManager items={menuItems} />
    </div>
  );
}
