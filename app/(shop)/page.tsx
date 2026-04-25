import HomeMenuPage from "@/components/HomeMenuPage";
import { categories, menuItems } from "@/lib/menu";

export default function HomePage() {
  return <HomeMenuPage items={menuItems} categories={categories} />;
}
