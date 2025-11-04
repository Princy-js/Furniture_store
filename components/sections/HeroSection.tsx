"use client"

import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { useTranslations } from 'next-intl';

interface HeroSectionProps {
  onButtonClick?: () => void;
}

export default function HeroSection({ onButtonClick }: HeroSectionProps) {
  const t = useTranslations('promoBanners');
  const tCommon = useTranslations('common');
  
  // Get first banner (hero banner)
  const banner = t.raw('items.0');
  
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      console.log('Explore Collection clicked');
    }
  };

  return (
    <div className="relative container w-full h-bannerHeight md:h-m_height overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={banner.image}
          alt={banner.title}
          fill
          priority
          className="object-cover"
          sizes="img_w"
        />
        <div className="absolute inset-0 bg-shadow" />
      </div>

      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-secondary">
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {banner.title}
            </div>

            <p className="text-lg md:text-xl mb-8 text-secondary-light">
              {banner.description}
            </p>

            <Button variant='primary' size="lg" onClick={handleClick}>
              {tCommon('exploreCollection')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// import React from 'react';
// import Image from 'next/image';
// import Button from '@/components/ui/Button';
// import { PromoBanner } from '@/types';  


// interface HeroSectionProps {
//   banner: PromoBanner;      // ← Use the imported type
//   buttonText?: string;
//   buttonLink?: string;
//   onButtonClick?: () => void;
// }

// export default function HeroSection({
//   banner,                   // ← Receive whole banner object
//   buttonText,
//   onButtonClick,
// }: HeroSectionProps) {
  
//   const handleClick = () => {
//     if (onButtonClick) {
//       onButtonClick();
//     } else {
//       console.log('Explore Collection clicked');
//     }
//   };

//   return (
//     <div className="relative container w-full h-bannerHeight md:h-m_height  overflow-hidden">
//       <div className="absolute inset-0">
//         <Image
//           src={banner.image}        
//           alt={banner.title}        
//           fill
//           priority
//           className="object-cover"
//           sizes="img_w"
//         />
//         <div className="absolute inset-0 bg-shadow" />
//       </div>

//       <div className="relative h-full flex items-center justify-center">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto text-center text-secondary">
//             <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//               {banner.title}        
//             </div>

//             <p className="text-lg md:text-xl mb-8 text-secondary-light">
//               {banner.description}  
//             </p>

//             <Button
//             variant='primary' 
//             size="lg" onClick={handleClick}>
//               {buttonText}
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

