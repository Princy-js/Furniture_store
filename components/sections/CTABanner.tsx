"use client"

import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { useTranslations } from 'next-intl';

interface CTABannerProps {
  onButtonClick?: () => void;
}

export default function CTABanner({ onButtonClick }: CTABannerProps) {
  const t = useTranslations('promoBanners');
  const tCommon = useTranslations('common');
  
  // Get third banner (CTA banner - index 2)
  const banner = t.raw('items.2');
  
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      console.log('CTA banner button clicked');
    }
  };

  return (
    <div className="py-14 bg-secondary">
      <div className="container">
        <div className="relative w-full h-xl md:h-2xl overflow-hidden rounded-none">
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            className="object-cover"
            sizes="img_w"
            priority={false}
          />
          
          <div className="absolute inset-0 bg-shadow" />

          <div className="relative h-full flex items-center px-2 md:px-12 lg:px-16">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4 leading-tight">
                {banner.title}
              </h2>

              <p className="text-base md:text-lg text-secondary-light mb-6">
                {banner.description}
              </p>

              {banner.discount && (
                <p className="text-2xl font-bold text-secondary mb-4">
                  Save up to {banner.discount}!
                </p>
              )}

              <Button variant='primary' size="lg" onClick={handleClick}>
                {tCommon('exploreCollection')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


// import React from 'react';
// import Image from 'next/image';
// import Button from '@/components/ui/Button';
// import { PromoBanner } from '@/types';  // ← Import the type

// interface CTABannerProps {
//   banner: PromoBanner;      // ← Use imported type
//   buttonText?: string;
//   buttonLink?: string;
//   onButtonClick?: () => void;
  
// }

// export default function CTABanner({
//   banner,                   // ← Receive whole banner object
//   buttonText = 'Explore the Collection',
//   onButtonClick,
  
// }: CTABannerProps) {
  
//   const handleClick = () => {
//     if (onButtonClick) {
//       onButtonClick();
//     } else {
//       console.log('CTA banner button clicked');
//     }
//   };

//   return (
//     <div className="py-14 bg-secondary">
//       <div className="container">
//         {/* Banner with margins on left and right */}
//         <div className="relative w-full h-xl md:h-2xl overflow-hidden rounded-none">
//           {/* Background Image */}
//           <Image
//             src={banner.image}        // ← Use banner.image
//             alt={banner.title}        // ← Use banner.title
//             fill
//             className="object-cover"
//             sizes="img_w"
//             priority={false}
//           />
          
//           {/* Overlay */}
//           <div className="absolute inset-0 bg-shadow" />

//           {/* Content */}
//           <div className="relative h-full flex items-center px-2 md:px-12 lg:px-16">
//             <div className="max-w-xl">
//               {/* Title */}
//               <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4 leading-tight">
//                 {banner.title}        
//               </h2>

//               {/* Description */}
//               <p className="text-base md:text-lg text-secondary-light mb-6">
//                 {banner.description}  
//               </p>

//               {/* Optional Discount */}
//               {banner.discount && (
//                 <p className="text-2xl font-bold text-secondary mb-4">
//                   Save up to {banner.discount}!
//                 </p>
//               )}

//               {/* Button */}
              
//                 <Button
//                   variant='primary'
//                   size="lg"
//                   onClick={handleClick}
//                 >
//                   {buttonText}
//                 </Button>
              
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }