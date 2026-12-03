"use client";

import Link from "next/link";
import { useState } from "react";

import LikeButton from "@/components/LikeButton";
import Button from "@/components/ui/Button";
import { useCart } from "@/lib/store";
import type { Product } from "@/types/product";

interface AddToCartProps {
  product: Product;
}

export default function AddToCart({ product }: AddToCartProps) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const outOfStock = product.stock <= 0;

  function handleAdd() {
    add(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
      quantity,
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center overflow-hidden rounded-lg border border-line">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="px-4 py-3 hover:bg-slate-50"
          >
            −
          </button>

          <span className="w-10 text-center font-semibold">{quantity}</span>

          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
            className="px-4 py-3 hover:bg-slate-50"
          >
            +
          </button>
        </div>

        <Button size="lg" disabled={outOfStock} onClick={handleAdd}>
          🛒 {outOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>

        <LikeButton productId={product.id} className="h-12 w-12" />
      </div>

      {added && (
        <p className="text-sm font-medium text-green-600" role="status">
          ✓ Added to cart.{" "}
          <Link href="/cart" className="underline">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}