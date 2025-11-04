import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import Icon from '@/components/ui/Icon';
import { Star } from 'lucide-react';

interface ShopFavoriteProductCardProps {
  product: Product;
}

export default function ShopFavoriteProductCard({ product }: ShopFavoriteProductCardProps) {
   const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, '').trim();
  };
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
        <div className="absolute top-2 left-2">
          <div className="backdrop-blur-sm px-1 py-1 sm:px-2 lg:px-3 bg-secondary rounded">
            <div className="flex items-center gap-1 text-xs text-primary-light">
              <Icon icon={Star} size="sm" className="text-primary-light fill-primary-light" />
              <span> {product.rating}({product.review_count} Reviews)</span>
           
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-1">
        {/* Product Name */}
        <h3 className="text-xs md:text-sm lg:text-xl font-semibold text-primary mb-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs sm:text-sm lg:text-base text-primary-light mb-2 line-clamp-2">
            {/* {product.description} */}
            {stripHtml(product.description)}
          </p>
        )}

        {/* Price */}
        <div>
          <span className="text-md font-bold text-primary">
            ₹ {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}


