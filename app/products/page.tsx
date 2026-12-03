import Link from "next/link";

import PriceRange from "@/components/PriceRange";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, getProducts } from "@/lib/api";
import { getValue } from "@/lib/utils";

type QueryValue = string | string[] | undefined;

interface PageProps {
  searchParams: Promise<{
    category?: QueryValue;
    search?: QueryValue;
    sort?: QueryValue;
    maxPrice?: QueryValue;
  }>;
}

export const metadata = { title: "Products" };

export default async function ProductsPage({ searchParams }: PageProps) {
  const query = await searchParams;

  const category = getValue(query.category);
  const search = getValue(query.search).trim().toLowerCase();
  const sort = getValue(query.sort);

  const allProducts = await getProducts();

  const priceCeiling = allProducts.length
    ? Math.ceil(Math.max(...allProducts.map((product) => product.price)))
    : 0;

  const maxPriceParam = Number(getValue(query.maxPrice));
  const maxPrice = maxPriceParam > 0 ? maxPriceParam : priceCeiling;

  const filtered = allProducts.filter((product) => {
    const matchesCategory = !category || product.category === category;

    const matchesSearch =
      !search ||
      product.title.toLowerCase().includes(search) ||
      (product.brand ?? "").toLowerCase().includes(search) ||
      product.tags.some((tag) => tag.toLowerCase().includes(search));

    return matchesCategory && matchesSearch && product.price <= maxPrice;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  const radioClass = "flex cursor-pointer items-center gap-2 text-sm";

  return (
    <section>
      <h1 className="text-4xl font-bold">Products</h1>
      <p className="mb-6 mt-1 text-muted">
        Explore our latest makeup, skin care and fragrances.
      </p>

      <form
        action="/products"
        method="GET"
        className="grid items-start gap-6 lg:grid-cols-[260px_1fr]"
      >
        <aside className="space-y-6 rounded-card border border-line bg-surface p-5">
          <div>
            <label htmlFor="search" className="mb-2 block font-semibold">
              Search
            </label>
            <input
              id="search"
              type="text"
              name="search"
              defaultValue={getValue(query.search)}
              placeholder="Search products..."
              className="w-full rounded-lg border border-line p-3 text-sm outline-none focus:border-brand"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="mb-2 font-semibold">Categories</legend>

            <label className={radioClass}>
              <input
                type="radio"
                name="category"
                value=""
                defaultChecked={!category}
                className="accent-brand"
              />
              All Products ({allProducts.length})
            </label>

            {CATEGORIES.map((item) => (
              <label key={item.slug} className={radioClass}>
                <input
                  type="radio"
                  name="category"
                  value={item.slug}
                  defaultChecked={category === item.slug}
                  className="accent-brand"
                />
                {item.name} (
                {allProducts.filter((p) => p.category === item.slug).length})
              </label>
            ))}
          </fieldset>

          <PriceRange
            key={`${maxPrice}-${priceCeiling}`}
            max={priceCeiling}
            defaultValue={maxPrice}
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Apply Filters
            </button>

            <Link
              href="/products"
              className="rounded-lg border border-line px-4 py-3 text-sm font-semibold hover:bg-slate-50"
            >
              Reset
            </Link>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-muted">{filtered.length} products found</p>

            <label className="flex items-center gap-2 text-sm">
              Sort by:
              <select
                name="sort"
                defaultValue={sort}
                className="rounded-lg border border-line bg-white p-2"
              >
                <option value="">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-card border border-line bg-surface p-10 text-center text-muted">
              No products found.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </form>
    </section>
  );
}