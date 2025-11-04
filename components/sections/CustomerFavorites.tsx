// import React from 'react';

// import FavoriteProductCard from '@/components/cards/FavoriteProductCard';
// import { Product } from '@/types';

// interface CustomerFavoritesProps {
//   products: Product[];
// }

// export default function CustomerFavorites({ products }: CustomerFavoritesProps) {
//   console.log("Rendering products:", products);
//   return (
//     <div className="pb-14 pt-10 bg-secondary">
//       <div className="container">
//         {/* Section Heading */}
//         <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
//           Customer Favorites
//         </h2>

//         {/* Products Grid - 3 Columns */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {products.map((product) => (
//             <FavoriteProductCard
//               key={product.id}
//               product={product}
//             />
//           ))}
//         </div>
//          {products.length === 0 && (
//           <p className="text-center text-gray-500">No favorites yet</p>
//         )}
//       </div>
//     </div>
//   );

  
// }

"use client";

import React from "react";
import { Product } from "@/types";
import FavoriteProductCard from "@/components/cards/FavoriteProductCard";
import { useResponsiveCarousel } from "@/hooks/useResponsiveCarousel";

interface CustomerFavoritesProps {
  products: Product[];
}

export default function CustomerFavorites({ products }: CustomerFavoritesProps) {
  const { emblaRef, isDesktop } = useResponsiveCarousel({
    autoplayDelay: 3000,
    desktopBreakpoint: 1024, // matches your theme's lg breakpoint
  });

  if (!products || products.length === 0) {
    return (
      <section className="pb-14 pt-10 bg-secondary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Customer Favorites
          </h2>
          <p className="text-gray-500">No favorites yet</p>
        </div>
      </section>
    );
  }

  return (
    <section className="pb-14 pt-10 bg-secondary">
      <div className="container">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
          Customer Favorites
        </h2>

        {/* Responsive Layout */}
        {!isDesktop ? (
          // Embla carousel for small screens
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_30%]"
                >
                  <FavoriteProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Static grid for large screens
          <div className="grid grid-cols-3">
            {products.map((product) => (
              <FavoriteProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
