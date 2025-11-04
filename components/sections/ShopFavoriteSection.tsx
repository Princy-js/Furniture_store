// "use client";

// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { Product } from "@/types";
// import { ProductCarouselSettings } from "@/theme/carouselSettings";
// import ShopFavoriteProductCard from "@/components/cards/ShopFavoriteProductCard";

// interface ShopFavoriteSectionProps {
//   products: Product[];
// }

// export default function ShopFavoriteSection({ products }: ShopFavoriteSectionProps) {
    
//   return (
//      <div className="pt-10 pb-10 lg:pb-20 lg:pt-10 bg-secondary">
//      <div className="container">
//        {/* Section Heading */}
//        <h2 className="text-2xl md:text-4xl font-bold text-primary mb-8 item-justify-left">
//          Most Loved by Our Customers
//         </h2>

//          {/* Products Grid - 3 Columns */}
        
//           <Slider {...ProductCarouselSettings}>
//           {products.map((product) => (
//             <ShopFavoriteProductCard
//               key={product.id}
//               product={product}
//             />
//           ))}
//           </Slider>
       
//       </div>
//     </div>
//   );
// }

// "use client";

// import React from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";
// import { Product } from "@/types";
// import ShopFavoriteProductCard from "@/components/cards/ShopFavoriteProductCard";

// interface ShopFavoriteSectionProps {
//   products: Product[];
// }

// export default function ShopFavoriteSection({ products }: ShopFavoriteSectionProps) {
//   const [emblaRef] = useEmblaCarousel(
//     { loop: true, align: "center" },
//     [Autoplay({ delay: 3000 })]
//   );

//   if (!products || products.length === 0) return null;

//   return (
//     <div className="pt-10 pb-10 lg:pb-20 lg:pt-10 bg-secondary">
//       <div className="container">
//         {/* Section Heading */}
//         <h2 className="text-2xl md:text-4xl font-bold text-primary mb-8">
//           Most Loved by Our Customers
//         </h2>

//         {/* Embla Carousel */}
//         <div className="overflow-hidden" ref={emblaRef}>
//           <div className="flex">
//             {products.map((product) => (
//               <div
//                 key={product.id}
//                 className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_31%] lg:flex-[0_0_30%]"
//               >
//                 <ShopFavoriteProductCard product={product} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import React from "react";
import { Product } from "@/types";
import ShopFavoriteProductCard from "@/components/cards/ShopFavoriteProductCard";
import { useResponsiveCarousel } from "@/hooks/useResponsiveCarousel";

interface ShopFavoriteSectionProps {
  products: Product[];
}

export default function ShopFavoriteSection({ products }: ShopFavoriteSectionProps) {
  const { emblaRef, isDesktop } = useResponsiveCarousel({
    autoplayDelay: 3000,
    desktopBreakpoint: 1024, // same as your breakpoints.lg
  });

  if (!products || products.length === 0) return null;

  return (
    <section className="pt-10 pb-10 lg:pb-20 lg:pt-10 bg-secondary">
      <div className="container">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-primary mb-8 text-left">
          Most Loved by Our Customers
        </h2>

        {/* Carousel for mobile/tablet */}
        {!isDesktop ? (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_30%]"
                >
                  <ShopFavoriteProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Static grid for large screens
          <div className="grid grid-cols-3">
            {products.map((product) => (
              <ShopFavoriteProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

