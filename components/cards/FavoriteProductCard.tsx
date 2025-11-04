import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import Icon from '@/components/ui/Icon';
import { Star } from 'lucide-react';

interface FavoriteProductCardProps {
  product: Product;
}

export default function FavoriteProductCard({ product }: FavoriteProductCardProps) {
  return (
    <div className="bg-secondary rounded-none overflow-hidden mx-2">
      {/* Product Image with Overlays */}
      <div className="relative aspect-square bg-background overflow-hidden">
        {/* Background Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="max-w-3xl 100vw, max-w-6.5 img_w_h, img_w_q"
          className="object-cover"
          priority={false}
        />

        {/* Category Badge - Top Left on Image */}
        <div className="absolute top-1 left-1">
          <div className="px-3 py-1">
            <div className="flex items-center gap-1 text-xs text-primary-light">
              <span>{product.category}</span>
            </div>
          </div>
        </div>

        {/* Rating - Top Right on Image */}
        <div className="absolute top-1 right-2">
          <div className="px-2 py-1 rounded-sm flex items-center gap-1">
            <Icon icon={Star} size="sm" className="text-primary-light fill-primary-light" />
            <span className="text-sm font-semibold text-primary-medium">{product.rating}</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="text-base font-semibold text-primary-light mb-2">
          {product.name}
        </h3>

        {/* Price */}
        <div>
          <span className="text-xl font-bold text-primary">
            {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}


