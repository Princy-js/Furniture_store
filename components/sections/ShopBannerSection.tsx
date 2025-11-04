import React from 'react';
import { PromoBanner } from '@/types'; 
import ShopBanner from '@/components/banner/shopBanner'; 

interface ShopBannerProps {
  banner: PromoBanner[];      
}

export default function ShopBannerSection({  
  banner,                   
}: ShopBannerProps) {
  


  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 pb-14 bg-secondary">
       {banner.map((banner) => (
        <ShopBanner
            key={banner.id}
            banner={banner}
        />
      ))}
    </div>
  );
}