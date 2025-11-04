// components/sections/ProductdetailsSection.tsx
import React from 'react';
import { Product, ProductImage } from '@/types';
import ProductImageGallery from '@/components/product/ProductImageGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ProductTabs from '@/components/product/ProductTabs';

interface ProductSectionProps {
  product: Product;
}

/**
 * PURPOSE: Main product details section
 * DISPLAYS: Image gallery, product info, and tabs
 */
export default function ProductSection({ product }: ProductSectionProps) {
  // ========================================
  // TRANSFORM DATA
  // ========================================
  
  /**
   * Convert product images to gallery format
   * LOGIC:
   * 1. If product has images array with items → use them (MULTIPLE IMAGES)
   * 2. Otherwise fallback to single image field (BACKWARD COMPATIBLE)
   * 3. If no images at all → empty array
   * 
   * WHY: Gallery component expects ProductImage[] format
   */
  const images: ProductImage[] = React.useMemo(() => {
    // Case 1: Product has images array (NEW - multiple images)
    if (product.images && product.images.length > 0) {
      return product.images.map((img, index) => ({
        id: String(img.id), // Convert to string
        src: img.url,
        alt: `${product.name} - View ${index + 1}`,
      }));
    }
    
    // Case 2: Fallback to single image field (OLD - backward compatible)
    if (product.image) {
      return [
        {
          id: '1',
          src: product.image,
          alt: product.name,
        }
      ];
    }
    
    // Case 3: No images at all
    return [];
  }, [product]);

  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="container bg-secondary py-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* LEFT — Image Gallery */}
        <ProductImageGallery images={images} />

        {/* RIGHT — Info + Tabs */}
        <div className="flex flex-col gap-8">
          <ProductInfo product={product} />
          <ProductTabs product={product} />
        </div>
      </div>
    </div>
  );
}



