import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';


interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  showRating?: boolean;
}

export default function ProductCard({
  product,
  showRating = false,
}: ProductCardProps) {
  
  
  return (
    <div className="group bg-secondary rounded-none overflow-hidden">
      {/* Product Image Container */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden p-0">
        {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="max-w-3xl img_w, max-w-4xl img_w_h, img_w_q"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          priority={false}
        />
         ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image
          </div>
        )}
      </div>

      {/* Product Info Container */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="text-sm font-semibold text-primary mb-2 line-clamp-2 h-5">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mb-3">
          <span className="text-lg font-normal text-primary">
            {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}