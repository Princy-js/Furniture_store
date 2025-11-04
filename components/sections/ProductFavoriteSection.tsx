// // components/sections/ProductFavoriteSection.tsx
// "use client";

// import React, { useMemo } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { useProductsWithCategory } from "@/hooks/useProductsWithCategory";
// import { ProductCarouselSettings } from "@/theme/carouselSettings";
// import ProductDetailsCard from "@/components/cards/ProductDetailsCard";

// interface ProductFavoriteSectionProps {
//   excludeProductId?: number;
// }

// /**
//  * Product Favorite Section
//  * PURPOSE: Show "You Might Also Like" products
//  * FEATURES: Fetches 20 products, shuffles, shows 6 random
//  */
// export default function ProductFavoriteSection({ 
//   excludeProductId 
// }: ProductFavoriteSectionProps) {
  
//   // ✅ Fetch products with category using reusable hook
//   const { products: allProducts, isLoading, error } = useProductsWithCategory({ 
//     limit: 20, // Fetch 20 to have variety for shuffling
//   });

//   // ✅ Filter out current product, shuffle, and take 6
//   const randomProducts = useMemo(() => {
//     // Filter out current product if provided
//     let filtered = excludeProductId 
//       ? allProducts.filter(p => p.id !== excludeProductId)
//       : allProducts;

//     // Shuffle array using Fisher-Yates algorithm
//     const shuffled = [...filtered];
//     for (let i = shuffled.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//     }

//     // Return first 6 shuffled products
//     return shuffled.slice(0, 6);
//   }, [allProducts, excludeProductId]);

//   // ========================================
//   // LOADING STATE
//   // ========================================
  
//   if (isLoading) {
//     return (
//       <div className="bg-secondary">
//         <div className="container">
//           <h2 className="text-2xl md:text-4xl font-bold text-primary mb-8">
//             You Might Also Like
//           </h2>
//           <div className="flex items-center justify-center py-12">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ========================================
//   // ERROR / EMPTY STATE
//   // ========================================
  
//   // Hide section if error or no products
//   if (error || randomProducts.length === 0) {
//     return null;
//   }

//   // ========================================
//   // RENDER SECTION
//   // ========================================
  
//   return (
//     <div className="py-4 md:py-10 lg:py-10 bg-secondary">
//       <div className="container">
//         {/* Section Heading */}
//         <h2 className="text-2xl md:text-4xl font-bold text-primary mb-8">
//           You Might Also Like
//         </h2>

//         {/* Product Carousel */}
//         <Slider {...ProductCarouselSettings}>
//           {randomProducts.map((product) => (
//             <div key={product.id} className="px-2">
//               <ProductDetailsCard product={product} />
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// }

// components/sections/ProductFavoriteSection.tsx
"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import ProductDetailsCard from "@/components/cards/ProductDetailsCard";
import { useProductsWithCategory } from "@/hooks/useProductsWithCategory";

export default function ProductFavoriteSection({ excludeProductId }: { excludeProductId?: number }) {
  const { products, isLoading, error } = useProductsWithCategory({ limit: 20 });
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [Autoplay({ delay: 2500 })]);

  if (isLoading) return <p>Loading...</p>;
  if (error || products.length === 0) return null;

  const randomProducts = products.slice(0, 6); // simplified

  return (
    <div className="py-6 container bg-secondary">
       <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
          You May Also Like
        </h2>


      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {randomProducts.map((product) => (
            <div key={product.id} className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_30%]">
              <ProductDetailsCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
