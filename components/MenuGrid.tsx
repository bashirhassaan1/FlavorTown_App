import MenuCard from "@/components/MenuCard";
import type { MenuItem } from "@/types";

type MenuGridProps = { items: MenuItem[] };

export default function MenuGrid({ items }: MenuGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => <MenuCard key={item.id} item={item} />)}
    </div>
  );
}
