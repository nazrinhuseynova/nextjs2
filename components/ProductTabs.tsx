"use client";

import { useState } from "react";

import ProductReviews from "@/components/ProductReviews";
import { getCategoryName } from "@/lib/api";
import type { Product } from "@/types/product";

type Tab = "description" | "specifications" | "comments";

interface ProductTabsProps {
  product: Product;
}

export default function ProductTabs({ product }: ProductTabsProps) {
  const [tab, setTab] = useState<Tab>("description");

  const tabs: { id: Tab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "specifications", label: "Specifications" },
    { id: "comments", label: `Comments (${product.reviews.length})` },
  ];

  const specs: [string, string][] = [
    ["Brand", product.brand ?? "—"],
    ["Category", getCategoryName(product.category)],
    ["SKU", product.sku],
    ["Weight", String(product.weight)],
    [
      "Dimensions",
      `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`,
    ],
    ["Warranty", product.warrantyInformation],
    ["Shipping", product.shippingInformation],
    ["Return policy", product.returnPolicy],
    ["Minimum order", String(product.minimumOrderQuantity)],
    ["Barcode", product.meta.barcode],
  ];

  return (
    <section className="rounded-card border border-line bg-surface">
      <div role="tablist" className="flex flex-wrap gap-6 border-b border-line px-6">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`-mb-px border-b-2 py-4 text-sm font-semibold ${
              tab === item.id
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-slate-800"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === "description" && (
          <div className="space-y-4">
            <p className="leading-relaxed text-slate-700">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {tab === "specifications" && (
          <dl className="divide-y divide-line">
            {specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-2 gap-4 py-3 text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "comments" && (
          <ProductReviews
            productId={product.id}
            apiReviews={product.reviews}
          />
        )}
      </div>
    </section>
  );
}