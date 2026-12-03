import type { ReactNode } from "react";

type Variant = "default" | "success" | "danger" | "warning";

interface BadgeProps {
  children: ReactNode;
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  default: "bg-pink-100 text-pink-700",
  success: "bg-green-100 text-green-700",
  danger: "bg-red-100 text-red-700",
  warning: "bg-yellow-100 text-yellow-700",
};

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`
        inline-block rounded-full px-3 py-1
        text-xs font-semibold
        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
}