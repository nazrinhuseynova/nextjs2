"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useCart, useFavorites } from "@/lib/store";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const favorites = useFavorites();

  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-bold text-brand">
          💄 GlowBeauty
        </Link>

        <div className="order-3 flex w-full flex-wrap gap-1 md:order-none md:w-auto">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-brand text-white"
                    : "text-slate-600 hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <form action="/products" method="GET">
            <input
              type="search"
              name="search"
              placeholder="Search products..."
              aria-label="Search products"
              className="w-40 rounded-lg border border-line bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand sm:w-56"
            />
          </form>

          <Link
            href="/favorites"
            aria-label="Favorites"
            title="Favorites"
            className="relative rounded-lg px-2 py-1 text-xl text-brand"
          >
            ♥
            {favorites.ids.length > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-brand px-1.5 text-xs font-bold text-white">
                {favorites.ids.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-lg px-2 py-1 text-xl"
          >
            🛒
            {count > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-brand px-1.5 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}