// "use client";

// import React, { useState } from "react";
// import { ProductDetails } from "@/types";

// interface Props {
//   product: ProductDetails;
// }

// const tabs = ["Details", "Features", "Returns & Exchanges"];

// export default function ProductTabs({ product }: Props) {
//   const [active, setActive] = useState("Details");

//   return (
//     <div className="mt-10">
//       {/* Tabs Header */}
//       <div className="flex flex-wrap border-b border-gray-300 gap-6 text-sm">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActive(tab)}
//             className={`pb-2 ${
//               active === tab
//                 ? "border-b-2 border-black font-medium"
//                 : "text-gray-500"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Tabs Content */}
//       <div className="mt-4 text-sm text-gray-700">
//         {active === "Details" && (
//           <table className="w-full border-collapse text-left text-sm">
//             <tbody>
//               {Object.entries(product.specs).map(([key, value]) => (
//                 <tr key={key} className="border-b border-gray-200">
//                   <td className="py-2 font-medium capitalize w-1/4">{key}</td>
//                   <td className="py-2">{value}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}

//         {active === "Features" && (
//           <ul className="list-disc list-inside">
//             {product.features.map((f, i) => (
//               <li key={i}>{f}</li>
//             ))}
//           </ul>
//         )}

//         {active === "Returns & Exchanges" && (
//           <ul className="list-disc list-inside">
//             {product.returns.map((r, i) => (
//               <li key={i}>{r}</li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// // }
// "use client";

// import React, { useState } from "react";
// import { ProductDetails } from "@/types";

// interface Props {
//   product: ProductDetails;
// }

// const tabs = ["Details", "Features", "Returns & Exchanges"];

// export default function ProductTabs({ product }: Props) {
//   const [active, setActive] = useState("Details");

//   return (
//     <div className="mt-10">
//       {/* Tabs Header */}
//       <div className="flex border-b border-gray-300 text-sm overflow-x-auto no-scrollbar whitespace-nowrap gap-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActive(tab)}
//             className={`pb-2 flex-shrink-0 ${
//               active === tab
//                 ? "border-b-2 border-black font-medium text-black"
//                 : "text-gray-500 hover:text-black"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Tabs Content */}
//       <div className="mt-4 text-sm text-gray-700">
//         {active === "Details" && (
//           <table className="w-full border-collapse text-left text-sm">
//             <tbody>
//               {Object.entries(product.specs).map(([key, value]) => (
//                 <tr key={key} className="border-b border-secondary">
//                   <td className="py-2 font-medium capitalize w-1/4">{key}</td>
//                   <td className="py-2">{value}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}

//         {active === "Features" && (
//           <ul className="list-disc list-inside">
//             {product.features.map((f, i) => (
//               <li key={i}>{f}</li>
//             ))}
//           </ul>
//         )}

//         {active === "Returns & Exchanges" && (
//           <ul className="list-disc list-inside">
//             {product.returns.map((r, i) => (
//               <li key={i}>{r}</li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }



// components/product/ProductTabs.tsx
"use client";

import React, { useState } from "react";
import { Product } from "@/types";

interface Props {
  product: Product;
}

const tabs = ["Details", "Reviews", "Returns & Exchanges"];

export default function ProductTabs({ product }: Props) {
  const [active, setActive] = useState("Details");

  return (
    <div className="mt-8">
      {/* Tabs Header */}
      <div className="flex border-b border-gray-300 text-sm overflow-x-auto no-scrollbar whitespace-nowrap gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-3 whitespace-nowrap ${
              active === tab
                ? "border-b-2 border-black font-medium text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      <div className="mt-4 text-sm">
        {/* Details Tab */}
        {active === "Details" && (
          <table className="w-full text-sm">
            <tbody>
              {product.category && (
                <tr className="border-b border-secondary">
                  <td className="py-1 font-medium w-1/4">Category</td>
                  <td className="py-1 text-primary-light">{product.category}</td>
                </tr>
              )}
              <tr className="border-b border-secondary">
                <td className="py-1 font-medium w-1/4">Price</td>
                <td className="py-1 text-primary-light">₹{product.price.toFixed(2)}</td>
              </tr>
              {product.special_price && (
                <tr className="border-b border-secondary">
                  <td className="py-1 font-medium w-1/4">Special Price</td>
                  <td className="py-1 text-green-600 font-semibold">
                    ₹{product.special_price.toFixed(2)}
                  </td>
                </tr>
              )}
              <tr className="border-b border-secondary">
                <td className="py-1 font-medium w-1/4">Weight</td>
                <td className="py-1 text-primary-light">
                  {/* TODO: Add weight field to Bagisto product */}
                  N/A
                </td>
              </tr>
              <tr className="border-b border-secondary">
                <td className="py-1 font-medium w-1/4">Color</td>
                <td className="py-1 text-primary-light">
                  {/* TODO: Add color field to Bagisto product */}
                  Natural Oak
                </td>
              </tr>
            </tbody>
          </table>
        )}

        {/* Reviews Tab */}
        {active === "Reviews" && (
          <div>
            {product.review_count && product.review_count > 0 ? (
              <div>
                {/* Rating Summary */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl font-bold">
                    {product.rating?.toFixed(1) || '0.0'}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-xl ${
                            star <= (product.rating || 0)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">
                      Based on {product.review_count} {product.review_count === 1 ? 'review' : 'reviews'}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-500 italic">
                  Customer reviews will be displayed here.
                </p>
              </div>
            ) : (
              <div className="py-8">
                <p className="text-gray-500 mb-2">No reviews yet</p>
                <p className="text-sm text-gray-400">
                  Be the first to review this product!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Returns & Exchanges Tab */}
        {active === "Returns & Exchanges" && (
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Return Policy</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>30-day return window from date of delivery</li>
                <li>Refund processed within 5-7 business days</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">Exchange Policy</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Free exchanges within 30 days</li>
                <li>One-time exchange per order</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}