import React from 'react';
import Image from 'next/image';
import { PromoBanner } from '@/types';  


interface ShopBannerProps {
  banner: PromoBanner;      // Use the imported typ
}

export default function ShopBanner({
  banner,                   // Receive whole banner object
}: ShopBannerProps) {

    return (
      <div className="relative pt-5 pb-10 lg:pt-10 lg:pb-20 bg-secondary">
        <div className="container">
          {/* Banner with margins on left and right */}
          <div className="relative h-20 md:h-xl overflow-hidden rounded-none">
            {/* Background Image */}
            <Image
              src={banner.image}        // Use banner.image
              alt={banner.title}        // Use banner.title
              fill
              className="object-fill"
              sizes="img_w"
              priority={false}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-shadow" />
  
            {/* Content */}
            <div className="relative h-full flex items-center px-2 md:px-12 lg:px-16">
              <div className="max-w-3xl mx-auto text-center text-secondary-light">
                {/* Title */}
                <h2 className="text-xl md:text-3xl lg:text-5xl font-semibold py-xl">
                  {banner.title}        
                </h2>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

