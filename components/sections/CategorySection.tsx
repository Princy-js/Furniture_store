// "use client";

// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { Categories } from "@/types";
// import { categoryCarouselSettings } from "@/theme/carouselSettings";
// import CategoryCard from "@/components/cards/CategoryCard";

// interface CategoriesProps {
//   category: Categories[];
// }

// export default function CategorySection({ category }: CategoriesProps) {
//   const [isClient, setIsClient] = useState(false);

//   useEffect(() => {
//     // Only render slider on client
//     setIsClient(true);
//   }, []);

//   if (category.length === 0) {
//     return (
//       <div className="bg-secondary py-2 sm:py-3 lg:py-6">
//         <div className="container">
//           <div className="text-center py-12">
//             <p className="text-gray-500">No categories available</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-secondary py-2 sm:py-3 lg:py-6">
//       <div className="container">
//         {isClient ? (
//           <Slider {...categoryCarouselSettings}>
//             {category.map((cat) => (
//               <CategoryCard key={cat.id} category={cat} />
//             ))}
//           </Slider>
//         ) : (
//           // Optional fallback to prevent SSR layout shift
//           <div className="grid grid-cols-3 gap-4">
//             {category.slice(0, 3).map((cat) => (
//               <CategoryCard key={cat.id} category={cat} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Categories } from "@/types";
import CategoryCard from "@/components/cards/CategoryCard";

interface CategoriesProps {
  category: Categories[];
}

export default function CategorySection({ category }: CategoriesProps) {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: 3000 })] // autoplay for both desktop and mobile
  );

  if (!category || category.length === 0) {
    return (
      <div className="bg-secondary py-2 sm:py-3 lg:py-6">
        <div className="container text-center py-12">
          <p className="text-gray-500">No categories available</p>
        </div>
      </div>
    );
  }

  return (
    <section className="container bg-secondary py-2 sm:py-3 lg:py-6">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {category.map((cat) => (
            <div
              key={cat.id}
              className="
                flex-[0_0_33.33%]  /* 3 per view on small screens */
                sm:flex-[0_0_30%]
                md:flex-[0_0_25%]
                lg:flex-[0_0_20%]  /* 5 per view on large screens */
              "
            >
              <CategoryCard category={cat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
