
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';

interface ProductDetailsCardProps {
  product: Product;
}

export default function ProductDetailsCard({ product }: ProductDetailsCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
    <div className="bg-secondary rounded-none overflow-hidden mx-3">
      {/* Product Image with Overlays */}
      <div className="relative aspect-square bg-background overflow-hidden">
        {/* Background Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
          priority={false}
        />
      </div>

      {/* Product Info */}
      <div className="p-2">
        {/* Product Name */}
        <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-primary mb-2">
          {product.name}
        </h3>


       <div className="flex items-center gap-2">
  <span className="text-xs sm:text-sm lg:text-base font-semibold text-primary">
    ₹{product.price}
  </span>
  
  {product.category && (
    <span className="text-sm sm:text-xs lg:text-sm text-secondary-dark capitalize">
      {product.category}
    </span>
  )}
</div>

      </div>
    </div>
    </Link>
  );
}
