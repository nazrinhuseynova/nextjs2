interface StarsProps {
  rating: number;
  className?: string;
}

export default function Stars({ rating, className = "" }: StarsProps) {
  const percent = Math.min(Math.max(rating, 0), 5) * 20;

  return (
    <span
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      className={`relative inline-block leading-none text-slate-300 ${className}`}
    >
      ★★★★★
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-amber-400"
        style={{ width: `${percent}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}