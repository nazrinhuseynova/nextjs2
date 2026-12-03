export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}


export function getOldPrice(price: number, discountPercentage: number) {
  if (discountPercentage < 1) {
    return null;
  }

  return price / (1 - discountPercentage / 100);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function getStockVariant(status: string) {
  if (status === "In Stock") return "success" as const;
  if (status === "Low Stock") return "warning" as const;
  return "danger" as const;
}

export function getValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}