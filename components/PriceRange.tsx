"use client";

import { useState } from "react";

interface PriceRangeProps {
  max: number;
  defaultValue: number;
}

export default function PriceRange({ max, defaultValue }: PriceRangeProps) {
  const [value, setValue] = useState(Math.min(defaultValue, max));

  return (
    <div>
      <label htmlFor="maxPrice" className="mb-2 block font-semibold">
        Price Range
      </label>

      <input
        id="maxPrice"
        type="range"
        name="maxPrice"
        min={0}
        max={max}
        step={1}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="w-full accent-brand"
      />

      <div className="mt-1 flex justify-between text-sm text-muted">
        <span>$0</span>
        <span className="font-semibold text-slate-800">up to ${value}</span>
      </div>
    </div>
  );
}