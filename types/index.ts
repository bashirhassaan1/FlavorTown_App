export type MenuCategory = "Burgers" | "Pizza" | "Drinks" | "Desserts";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  imageURL: string;
  isAvailable: boolean;
};

export type CartItem = MenuItem & { quantity: number };

export type OrderStatus = "pending" | "confirmed" | "preparing" | "out_for_delivery" | "delivered";

export type Order = {
  id: number;
  userName: string;
  userEmail: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
  address: string;
  createdAt: string;
};
