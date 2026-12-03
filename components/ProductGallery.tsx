"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className={`relative h-16 w-16 overflow-hidden rounded-lg border-2 bg-brand-soft ${
                selected === index ? "border-brand" : "border-line"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                sizes="64px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}

      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-brand-soft">
        <Image
          src={images[selected]}
          alt={title}
          fill
          unoptimized
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain p-6"
        />
      </div>
    </div>
  );
}