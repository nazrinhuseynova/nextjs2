import Image from "next/image";
import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import Badge from "@/components/ui/Badge";
import { CATEGORIES, getProducts } from "@/lib/api";

const features = [
  { icon: "🚚", title: "Fast Delivery", text: "2-3 days" },
  { icon: "🔒", title: "Secure Payment", text: "100% safe" },
  { icon: "↩️", title: "Easy Returns", text: "14-day policy" },
  { icon: "🎧", title: "24/7 Support", text: "We are here for you" },
];

export default async function HomePage() {
  const products = await getProducts();

  const topRated = [...products].sort((a, b) => b.rating - a.rating);
  const featured = topRated.slice(0, 4);
  const heroImages = topRated.slice(0, 3);

  return (
    <div className="space-y-16">
      <section
        className="
          grid items-center gap-10 overflow-hidden rounded-3xl
          border border-line bg-linear-to-br from-pink-100 via-rose-50 to-white
          p-8 md:grid-cols-2 md:p-14
        "
      >
        <div>
          <Badge>New Season Collection</Badge>

          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Discover Your
            <span className="block text-brand">Natural Glow</span>
          </h1>

          <p className="mt-6 max-w-lg text-muted md:text-lg">
            Makeup, skin care and fragrances from the brands you love,
            delivered to your door.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-brand px-6 py-4 font-semibold text-white hover:bg-brand-hover"
            >
              Shop Now →
            </Link>

            <Link
              href="/about"
              className="rounded-lg border border-line bg-white px-6 py-4 font-semibold hover:bg-slate-50"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {heroImages.map((product, index) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className={`relative aspect-3/4 overflow-hidden rounded-2xl bg-white shadow-lg ${
                index === 1 ? "mt-8" : ""
              }`}
            >
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                unoptimized
                priority
                sizes="(min-width: 768px) 15vw, 30vw"
                className="object-contain p-2"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-card border border-line bg-surface p-5"
          >
            <span className="text-3xl">{feature.icon}</span>
            <h3 className="mt-3 font-bold">{feature.title}</h3>
            <p className="mt-1 text-sm text-muted">{feature.text}</p>
          </article>
        ))}
      </section>

      <section>
        <h2 className="mb-6 text-3xl font-bold">Shop by Category</h2>

        <div className="grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={{ pathname: "/products", query: { category: category.slug } }}
              className="rounded-card border border-line bg-surface p-6 text-center transition hover:border-brand hover:shadow-lg"
            >
              <p className="text-xl font-bold">{category.name}</p>
              <p className="mt-1 text-sm text-muted">
                {products.filter((p) => p.category === category.slug).length}{" "}
                products
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Top Rated Products</h2>
            <p className="mt-2 text-muted">Our customers&apos; favorites.</p>
          </div>

          <Link href="/products" className="font-semibold text-brand">
            View All Products →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}