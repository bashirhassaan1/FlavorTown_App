import menuData from "@/data/menu.json";
import type { MenuCategory, MenuItem } from "@/types";

export const menuItems = menuData as MenuItem[];
export const categories: MenuCategory[] = ["Burgers", "Pizza", "Drinks", "Desserts"];
