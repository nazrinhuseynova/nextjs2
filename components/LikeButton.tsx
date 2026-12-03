"use client";

import { useFavorites } from "@/lib/store";

interface LikeButtonProps {
  productId: number;
  className?: string;
}

export default function LikeButton({
  productId,
  className = "",
}: LikeButtonProps) {
  const { has, toggle } = useFavorites();
  const liked = has(productId);

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Remove from favorites" : "Add to favorites"}
      onClick={() => toggle(productId)}
      className={`
        flex h-10 w-10 items-center justify-center
        rounded-full border border-line bg-white text-xl shadow-sm
        transition hover:scale-110
        ${liked ? "text-brand" : "text-slate-400"}
        ${className}
      `}
    >
      {liked ? "♥" : "♡"}
    </button>
  );
}