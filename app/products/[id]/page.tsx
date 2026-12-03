import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import AddToCart from "@/components/AddToCard";
import BackButton from "@/components/BackButton";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import ProductTabs from "@/components/ProductTabs";
import Badge from "@/components/ui/Badge";
import Stars from "@/components/ui/Stars";
import { getCategoryName, getProduct, getProducts } from "@/lib/api";
import { formatPrice, getOldPrice, getStockVariant } from "@/lib/utils";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  return { title: product?.title ?? "Product Not Found" };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const oldPrice = getOldPrice(product.price, product.discountPercentage);

  const related = (await getProducts())
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center gap-4">
        <BackButton />

        <nav className="flex flex-wrap gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand">
            Products
          </Link>
          <span>/</span>
          <span className="text-slate-800">{product.title}</span>
        </nav>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery
          images={product.images.length ? product.images : [product.thumbnail]}
          title={product.title}
        />

        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>{getCategoryName(product.category)}</Badge>
            <Badge variant={getStockVariant(product.availabilityStatus)}>
              {product.availabilityStatus}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            {product.title}
          </h1>

          {product.brand && (
            <p className="mt-1 text-muted">by {product.brand}</p>
          )}

          <div className="mt-3 flex items-center gap-2 text-sm">
            <Stars rating={product.rating} className="text-lg" />
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
            <span className="text-muted">
              ({product.reviews.length} reviews)
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="text-4xl font-bold">{formatPrice(product.price)}</p>

            {oldPrice && (
              <>
                <p className="text-lg text-muted line-through">
                  {formatPrice(oldPrice)}
                </p>
                <span className="rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                  -{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="my-6 leading-relaxed text-slate-600">
            {product.description}
          </p>

          <AddToCart product={product} />

          <p className="mt-4 text-sm text-muted">
            {product.shippingInformation} · {product.returnPolicy}
          </p>
        </div>
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <section>
          <h2 className="mb-5 text-2xl font-bold">Related Products</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}