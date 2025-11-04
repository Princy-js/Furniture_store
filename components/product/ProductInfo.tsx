// "use client";

// import React, { useState } from "react";
// import { ProductDetails } from "@/types";

// interface Props {
//   product: ProductDetails;
// }

// export default function ProductInfo({ product }: Props) {
//   const [qty, setQty] = useState(1);

//   return (
//     <div className="flex flex-col gap-4">
//       <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-primary">
//         {product.title}
//       </h1>

//       <div className="flex items-center gap-3">
//         <p className="text-lg text-primary-light font-semibold">{product.price}</p>
//         {product.oldPrice && (
//           <p className="text-sm text-secondary-dark line-through">{product.oldPrice}</p>
//         )}
//       </div>

//       <p className="text-sm text-secondary-dark leading-relaxed">{product.description}</p>

//       {/* Quantity & Add to Cart */}
//       <div className="flex items-center gap-4">
//         <div className="flex items-center border border-gray-300 rounded-sm">
//           <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1">
//             -
//           </button>
//           <span className="px-3">{qty}</span>
//           <button onClick={() => setQty(qty + 1)} className="px-3 py-1">
//             +
//           </button>
//         </div>
//         <button className="px-4 py-2 bg-primary text-secondary rounded-sm text-sm hover:bg-gray-800 transition-colors">
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }
// components/product/ProductInfo.tsx
// components/product/ProductInfo.tsx'use client';
// components/product/ProductInfo.tsx
'use client';

import React, { useState } from 'react';
import { Product } from '@/types';

interface Props {
  product: Product;
}

export default function ProductInfo({ product }: Props) {
  const [qty, setQty] = useState(1);

  const hasDiscount = 
    product.special_price !== null && 
    product.special_price !== undefined && 
    product.special_price < product.price;
  
  const discountPercent = hasDiscount && product.special_price
    ? Math.round(((product.price - product.special_price) / product.price) * 100)
    : 0;

  // ✅ Better function to clean HTML and remove extra spaces
  const getPlainText = (html: string) => {
    return html
      .replace(/<[^>]*>/g, ' ')  // Replace tags with space
      .replace(/\s+/g, ' ')       // Replace multiple spaces with single space
      .trim();                    // Remove leading/trailing spaces
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Product Name - Short Description */}
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-primary">
        {product.name}
        {product.short_description && (
          <span> – {getPlainText(product.short_description)}</span>
        )}
      </h1>

      {/* Price Section */}
      <div className="flex items-center gap-3">
        {hasDiscount && product.special_price ? (
          <>
            <p className="text-xl font-semibold text-primary">
              ₹{product.special_price.toFixed(2)}
            </p>
            <p className="text-lg text-gray-500 line-through">
              ₹{product.price.toFixed(2)}
            </p>
          </>
        ) : (
          <p className="text-2xl font-bold text-primary">
            ₹{product.price.toFixed(2)}
          </p>
        )}
      </div>
      {/* Full Description */}
      {product.description && (
        <div className="mt-4">
          <div 
            className="text-sm text-gray-700 leading-relaxed prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>
      )}
  <span className="text-sm font-medium">Qty</span>
      {/* Quantity & Add to Cart */}
      <div className="flex items-center gap-4">
       <div className="flex items-center border border-gray-300">
          <button 
            onClick={() => setQty(Math.max(1, qty - 1))} 
            className="px-3 py-2 hover:bg-gray-100 transition-colors"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="px-4 py-2 min-w-[3rem] text-center">{qty}</span>
          <button 
            onClick={() => setQty(qty + 1)} 
            className="px-3 py-2 hover:bg-gray-100 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button className="px-4 py-2 bg-primary text-secondary rounded-sm text-sm hover:bg-gray-800 transition-colors">
         Add to Cart
        </button>
      </div>

      
    </div>
  );
}