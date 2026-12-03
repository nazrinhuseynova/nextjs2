"use client";

import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import { useFavorites } from "@/lib/store";
import type { Product } from "@/types/product";

interface FavoritesViewProps {
  products: Product[];
}

export default function FavoritesView({ products }: FavoritesViewProps) {
  const { ids } = useFavorites();

  const favorites = products.filter((product) => ids.includes(product.id));

  return (
    <section>
      <h1 className="text-4xl font-bold">Favorites</h1>
      <p className="mb-6 mt-1 text-muted">
        {favorites.length} saved product{favorites.length === 1 ? "" : "s"}
      </p>

      {favorites.length === 0 ? (
        <div className="rounded-card border border-line bg-surface p-10 text-center">
          <p className="text-6xl">♡</p>
          <h2 className="mt-4 text-2xl font-bold">No favorites yet</h2>
          <p className="my-4 text-muted">
            Tap the heart on any product to save it here.
          </p>
          <Link
            href="/products"
            className="inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}