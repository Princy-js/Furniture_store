// components/product/ProductImageGallery.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/types";

interface Props {
  images: ProductImage[];
}

/**
 * PURPOSE: Display product images with gallery
 * FEATURES: Main image + thumbnails (only if multiple images)
 */
export default function ProductImageGallery({ images }: Props) {
  const [selectedImage, setSelectedImage] = useState<ProductImage>(images[0]);

  // Handle case when no images
  if (!images || images.length === 0) {
    return (
      <div className="relative w-full aspect-square overflow-hidden h-md lg:h-xl bg-gray-200 flex items-center justify-center">
        <p className="text-gray-500">No image available</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Main Image */}
      <div className="relative w-full aspect-square overflow-hidden h-md lg:h-xl">
        <Image
          src={selectedImage.src}
          alt={selectedImage.alt}
          fill
          className="object-fit transition-transform duration-500"
          priority
        />
      </div>

      {/* Thumbnail Grid - Only show if more than 1 image */}
      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 mt-4">
          {images.map((img) => (
            <div
              key={img.id}
              className={`relative aspect-square overflow-hidden cursor-pointer border ${
                selectedImage.id === img.id
                  ? "border-primary"
                  : "border-transparent"
              }`}
              onClick={() => setSelectedImage(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className={`object-cover hover:scale-105 transition-transform duration-300 ${
                  selectedImage.id === img.id ? "opacity-100" : "opacity-80"
                }`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}