import React from 'react';
import ProductCard from '@/components/cards/ProductCard';
import Button from '@/components/ui/Button';
import { Product } from '@/types';

interface LatestLooksProps {
  products: Product[];
  onViewAll?: () => void;
  showViewAll?: boolean;
}

export default function LatestLooks({
  products,
  onViewAll,
  showViewAll = true,
}: LatestLooksProps) {
  
  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
    } else {
      console.log('View All clicked');
    }
  };
  
console.log("Rendering products:", products);

  return (
    <div className="py-10 xl:py-20 bg-secondary">
      <div className="container">
        {/* Flexbox Layout: Sidebar + Grid */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left Sidebar - Info Section */}
          <div className="lg:w-1/4 lg:max-w-70 flex flex-col">
  {/* Title */}
  <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-8 leading-tight max-w-60">
    Latest Looks for Your Living Space
  </h2>

  {/* Spacer - pushes description and button to bottom */}
  <div className="flex-1" />

  {/* Bottom section with description and button */}
  <div>
    <p className="text-primary-light text-base mb-6">
      Explore our latest arrivals designed to refresh your home with modern elegance and cozy functionality
    </p>

    {showViewAll && (
      <Button
        variant="secondary"
        size="md"
        onClick={handleViewAll}
      >
         View All  
      </Button>
    )}
  </div>
</div>

          {/* Right Side - Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(productId) => {
                    console.log(`Product ${productId} added to cart`);
                  }}
                />
              ))}
            </div>
            {products.length === 0 && (
          <p className="text-center text-gray-500">No products available</p>
        )}
          </div>

        </div>
      </div>
    </div>
  );
}
