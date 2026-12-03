import { getProducts } from "@/lib/api";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const products = await getProducts();

  const averageRating = products.length
    ? products.reduce((total, product) => total + product.rating, 0) /
      products.length
    : 0;

  const stats = [
    { icon: "📦", value: `${products.length}`, label: "Products" },
    { icon: "👥", value: "5K+", label: "Happy Customers" },
    { icon: "⭐", value: averageRating.toFixed(1), label: "Avg. Rating" },
  ];

  return (
    <section>
      <h1 className="mb-5 text-4xl font-bold">About Us</h1>

      <p className="max-w-2xl text-muted">
        GlowBeauty is a modern beauty e-commerce project built with Next.js and
        React. It demonstrates routing, data fetching from a real API, comments
        and ratings, a cart and a clean, responsive design.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-card border border-line bg-surface p-6 text-center"
          >
            <p className="text-3xl">{stat.icon}</p>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}