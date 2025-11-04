import React from 'react';
import Image from 'next/image';
import { PromoBanner } from '@/types';

interface ShopBannerProps {
  banner: PromoBanner;
}

export default function ShopBanner({
  banner,
}: ShopBannerProps) {
  
  return (
    <div className="py-1 lg:py-20 bg-secondary">
      <div className="relative w-full h-40 md:h-70 overflow-hidden rounded-none">
        {/* Background Image */}
        <Image
          src={banner.image}
          alt={banner.title}
          fill
          className="object-cover"
          sizes="img_w"
          priority={false}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-shadow" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between py-5 md:py-10">
          <div className="max-w-xl">
            {/* Title */}
            <h2 className="text-lg md:text-3xl lg:text-4xl font-bold text-secondary-light leading-tight pl-4 md:pl-10 lg:pl-10 pr-10 md:pr-20 lg:pr-61.5">
              {banner.title}        
            </h2>
          </div>
          
          <div className="max-w-xl">
            {/* Description */}
            <p className="text-xxs md:text-base text-secondary-light pl-4 md:pl-10 lg:pl-10 pr-10 md:pr-20 lg:pr-20">
              {banner.description}  
            </p>  
          </div>
        </div>
      </div>
    </div>
  );
}