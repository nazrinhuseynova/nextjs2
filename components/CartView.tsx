"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import Button from "@/components/ui/Button";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_FROM = 50;
const SHIPPING_COST = 4.99;

export default function CartView() {
  const { items, setQuantity, remove, clear, total } = useCart();
  const [ordered, setOrdered] = useState(false);

  const shipping = total >= FREE_SHIPPING_FROM || total === 0 ? 0 : SHIPPING_COST;

  function handleCheckout() {
    clear();
    setOrdered(true);
  }

  if (ordered) {
    return (
      <div className="rounded-card border border-line bg-surface p-10 text-center">
        <p className="text-6xl">🎉</p>
        <h1 className="mt-4 text-3xl font-bold">Thank you for your order!</h1>
        <p className="my-4 text-muted">
          This is a demo store, so no real payment was made.
        </p>
        <Link
          href="/products"
          className="inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-card border border-line bg-surface p-10 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-3xl font-bold">Your cart is empty</h1>
        <p className="my-4 text-muted">Add some products to get started.</p>
        <Link
          href="/products"
          className="inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <section>
        <h1 className="mb-6 text-4xl font-bold">Shopping Cart</h1>

        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-surface p-4"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-brand-soft">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="80px"
                  className="object-contain p-1"
                />
              </div>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/products/${item.id}`}
                  className="font-bold hover:text-brand"
                >
                  {item.title}
                </Link>
                <p className="text-sm text-muted">{formatPrice(item.price)}</p>
              </div>

              <div className="flex items-center overflow-hidden rounded-lg border border-line">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                  className="px-3 py-2 hover:bg-slate-50"
                >
                  −
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-2 hover:bg-slate-50"
                >
                  +
                </button>
              </div>

              <p className="w-24 text-right font-bold">
                {formatPrice(item.price * item.quantity)}
              </p>

              <button
                type="button"
                aria-label={`Remove ${item.title}`}
                onClick={() => remove(item.id)}
                className="text-xl text-danger"
              >
                ✕
              </button>
            </article>
          ))}
        </div>
      </section>

      <aside className="h-fit rounded-card border border-line bg-surface p-6">
        <h2 className="mb-4 text-xl font-bold">Order Summary</h2>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted">Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>

          <div className="flex justify-between border-t border-line pt-3 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total + shipping)}</span>
          </div>
        </div>

        <p className="mt-3 text-xs text-muted">
          Free shipping on orders over ${FREE_SHIPPING_FROM}.
        </p>

        <Button className="mt-5 w-full" size="lg" onClick={handleCheckout}>
          Checkout
        </Button>

        <Button className="mt-3 w-full" variant="outline" onClick={clear}>
          Clear Cart
        </Button>
      </aside>
    </div>
  );
}