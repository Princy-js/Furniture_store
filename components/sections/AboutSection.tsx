"use client"

import React from 'react';
import Image from 'next/image';
import { Leaf, Sofa, Hammer, Truck } from 'lucide-react';
import { useTranslations } from 'next-intl';

// Icon mapping
const iconMap: { [key: string]: any } = {
  leaf: Leaf,
  sofa: Sofa,
  hammer: Hammer,
  truck: Truck,
};

export default function AboutSection() {
  const t = useTranslations('about');
  const features = t.raw('features.items');

  return (
    <section className="py-14 bg-background-light">
      <div className="container">
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Image */}
          <div className="relative h-xl lg:h-50 rounded-none overflow-hidden shadow-lg">
            <Image
              src="/images/banners/mid-banner.jpg"
              alt="Modern living room furniture"
              fill
              className="object-cover"
              sizes="max-w-3xl img_w, max-w-4xl img_w_h, img_w_q"
              priority
            />
          </div>

          {/* Right Side - Content */}
          <div className="lg:pl-8">
            {/* Label */}
            <p className="text-sm font-medium text-primary-light uppercase tracking-wider mb-3">
              {t('label')}
            </p>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
              {t('heading')}
            </h2>

            {/* Description */}
            <p className="text-primary-light text-sm mb-8 leading-relaxed">
              {t('description')}
            </p>
          </div>
           
        </div>

        {/* Features Grid - 2x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mt-12">
          {features.map((feature: any) => {
            const IconComponent = iconMap[feature.icon];
            
            return (
              <div key={feature.id} className="flex items-start gap-3">
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">
                  {IconComponent && (
                    <IconComponent className="w-6 h-6 text-primary-medium" strokeWidth={1.5} />
                  )}
                </div>

                {/* Text */}
                <div>
                  <h3 className="font-semibold text-primary mb-1 text-base">
                    {feature.title}
                  </h3>
                  <p className="text-primary-light text-sm leading-snug">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


// import React from 'react';
// import Image from 'next/image';
// import { Feature } from '@/types';
// import { Leaf, Sofa, Hammer, Truck } from 'lucide-react';

// interface AboutSectionProps {
//   features: Feature[];
// }

// // Icon mapping
// const iconMap: { [key: string]: any } = {
//   leaf: Leaf,
//   sofa: Sofa,
//   hammer: Hammer,
//   truck: Truck,
// };

// export default function AboutSection({ features }: AboutSectionProps) {
//   return (
//     <section className="py-14 bg-background-light">
//       <div className="container">
        
//         {/* Two Column Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
//           {/* Left Side - Image */}
//           <div className="relative h-xl lg:h-50 rounded-none overflow-hidden shadow-lg">
//             <Image
//               src="/images/banners/mid-banner.jpg"
//               alt="Modern living room furniture"
//               fill
//               className="object-cover"
//               sizes="max-w-3xl img_w, max-w-4xl img_w_h, img_w_q"
//               priority
//             />
//           </div>

//           {/* Right Side - Content */}
//           <div className="lg:pl-8">
//             {/* Label */}
//             <p className="text-sm font-medium text-primary-light uppercase tracking-wider mb-3">
//               About Us
//             </p>

//             {/* Heading */}
//             <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
//               Furniture with Heart, Made for Living
//             </h2>

//             {/* Description */}
//             <p className="text-primary-light text-sm mb-8 leading-relaxed">
//               Infurnish is more than just a furniture store — it's a destination for conscious living. We handpick every piece to offer high-quality, sustainable, and beautiful furniture that makes your space truly feel like home. With a passion for design and attention to detail, we help you create interiors that reflect your story.
//             </p>


//           </div>
           
//         </div>
//          {/* Features Grid - 2x2 */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mt-12">
//               {features.map((feature) => {
//                 const IconComponent = iconMap[feature.icon];
                
//                 return (
//                   <div key={feature.id} className="flex items-start gap-3">
//                     {/* Icon */}
//                     <div className="flex-shrink-0 mt-1">
//                       {IconComponent && (
//                         <IconComponent className="w-6 h-6 text-primary-medium" strokeWidth={1.5} />
//                       )}
//                     </div>

//                     {/* Text */}
//                     <div>
//                       <h3 className="font-semibold text-primary mb-1 text-base">
//                         {feature.title}
//                       </h3>
//                       <p className="text-primary-light text-sm leading-snug">
//                         {feature.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//       </div>
//     </section>
//   );
// }