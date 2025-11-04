import React from 'react';
import Image from 'next/image';
import Link from 'next/link'; // ✅ ADD THIS
import { Product } from '@/types';

interface ShopProductCardProps {
  product: Product;
}

export default function ShopProductCard({ product }: ShopProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}> {/* ✅ WRAP WITH LINK */}
      <div className="bg-secondary rounded-none overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"> {/* ✅ ADD HOVER */}
        {/* Product Image with Overlays */}
        <div className="relative aspect-square bg-background overflow-hidden">
          {/* Background Image */}
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 hover:scale-105"
            priority={false}
          />

          {/* Category Badge - Top Left on Image */}
          {product.category && (
            <div className="absolute top-1 left-1 lg:top-3 lg:left-3">
              <div className="backdrop-blur-sm bg-secondary px-1 py-1 sm:px-2 lg:px-3 rounded">
                <div className="flex items-center gap-1 text-xxs sm:text-xs lg:text-xs text-primary-light">
                  <span>{product.category}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-2">
          {/* Product Name */}
          <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-primary mb-2">
            {product.name}
          </h3>

          {/* Price */}
          <div>
            <span className="text-xs sm:text-sm lg:text-base font-normal text-primary-light mb-2">
              ₹{product.price}
            </span>
          </div>
        </div>
      </div>
    </Link> 
  );
}


// // components/cards/ShopProductCard.tsx
// import React from 'react';
// import Image from 'next/image';
// import { Product } from '@/types';

// interface ShopProductCardProps {
//   product: Product;
// }

// export default function ShopProductCard({ product }: ShopProductCardProps) {
//   return (
//     <div className="bg-secondary rounded-none overflow-hidden">
//       {/* Product Image with Overlays */}
//       <div className="relative aspect-square bg-background overflow-hidden">
//         {/* Background Image */}
//         <Image
//           src={product.image}
//           alt={product.name}
//           fill
//           sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
//           className="object-cover"
//           priority={false}
//         />

//         {/* Category Badge - Top Left on Image */}
//         {product.category && (
//           <div className="absolute top-1 left-1 lg:top-3 lg:left-3">
//             <div className="backdrop-blur-sm bg-secondary px-1 py-1 sm:px-2 lg:px-3 rounded">
//               <div className="flex items-center gap-1 text-xxs sm:text-xs lg:text-xs text-primary-light">
//                 <span>{product.category}</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Product Info */}
//       <div className="p-2">
//         {/* Product Name */}
//         <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-primary mb-2">
//           {product.name}
//         </h3>

//         {/* Price */}
//         <div>
//           <span className="text-xs sm:text-sm lg:text-base font-normal text-primary-light mb-2">
//             ₹{product.price}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }
