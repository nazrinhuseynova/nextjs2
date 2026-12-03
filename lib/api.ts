import type { Product, ProductsResponse } from "@/types/product";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://dummyjson.com";


export const CATEGORIES = [
  { slug: "beauty", name: "Makeup" },
  { slug: "skin-care", name: "Skin Care" },
  { slug: "fragrances", name: "Fragrances" },
];

export function getCategoryName(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug)?.name ?? slug;
}

const REVALIDATE_SECONDS = 3600;

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getProducts(): Promise<Product[]> {
  const results = await Promise.all(
    CATEGORIES.map((category) =>
      request<ProductsResponse>(
        `/products/category/${category.slug}?limit=100`,
      ),
    ),
  );

  return results.flatMap((result) => result.products);
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const response = await fetch(`${API_URL}/products/${id}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const product = (await response.json()) as Product;

  // yalnız makyaj / baxım / ətir məhsulları
  const allowed = CATEGORIES.some(
    (category) => category.slug === product.category,
  );

  return allowed ? product : null;
}