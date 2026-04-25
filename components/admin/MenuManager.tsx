import type { MenuItem } from "@/types";

type MenuManagerProps = { items: MenuItem[] };

export default function MenuManager({ items }: MenuManagerProps) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5">
      <h2 className="mb-4 text-lg font-semibold">Menu Manager (Read-only)</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-zinc-200 p-3">
            <p className="font-medium text-zinc-900">{item.name}</p>
            <p className="text-xs text-zinc-500">{item.category}</p>
            <p className="mt-1 text-sm text-zinc-600">${item.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
