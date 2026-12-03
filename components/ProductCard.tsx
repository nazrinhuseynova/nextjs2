import Image from "next/image";
import Link from "next/link";

import LikeButton from "@/components/LikeButton";
import Badge from "@/components/ui/Badge";
import Stars from "@/components/ui/Stars";
import { getCategoryName } from "@/lib/api";
import { formatPrice, getOldPrice, getStockVariant } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const oldPrice = getOldPrice(product.price, product.discountPercentage);

  return (
    <article
      className="
        group relative flex h-full flex-col overflow-hidden
        rounded-card border border-line bg-surface
        transition duration-300
        hover:-translate-y-1 hover:border-brand hover:shadow-xl
      "
    >
      <LikeButton
        productId={product.id}
        className="absolute right-3 top-3 z-10"
      />

      {oldPrice && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-brand px-2 py-1 text-xs font-bold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-brand-soft"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          unoptimized
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 100vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <Badge>{getCategoryName(product.category)}</Badge>
          <Badge variant={getStockVariant(product.availabilityStatus)}>
            {product.availabilityStatus}
          </Badge>
        </div>

        <h2 className="line-clamp-1 text-lg font-bold">{product.title}</h2>

        {product.brand && (
          <p className="text-sm text-muted">{product.brand}</p>
        )}

        <div className="mt-2 flex items-center gap-2 text-sm">
          <Stars rating={product.rating} />
          <span className="font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-muted">({product.reviews.length})</span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-brand">
              {formatPrice(product.price)}
            </p>

            {oldPrice && (
              <p className="text-sm text-muted line-through">
                {formatPrice(oldPrice)}
              </p>
            )}
          </div>

          <Link
            href={`/products/${product.id}`}
            className="
              mt-4 inline-flex w-full items-center justify-center
              rounded-lg bg-brand px-3 py-2
              text-sm font-semibold text-white
              transition hover:bg-brand-hover
            "
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}