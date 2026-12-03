import FavoritesView from "@/components/FavoritesView";
import { getProducts } from "@/lib/api";

export const metadata = { title: "Favorites" };

export default async function FavoritesPage() {
  const products = await getProducts();

  return <FavoritesView products={products} />;
}