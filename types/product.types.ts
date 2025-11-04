// types/product.types.ts

/**
 * PURPOSE: All product-related types
 * USED BY: Product services, hooks, components
 */

// ========================================
// BASE PRODUCT TYPE
// ========================================

/**
 * Base Product from Bagisto GraphQL
 * PURPOSE: Main product interface
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  special_price?: number | null;
  image: string;
  images?: BagistoImage[];
  category?: string | null;
  rating?: number | null;
  review_count?: number | null;
  description?: string | null;
  short_description?: string | null;
}

// ========================================
// PRODUCT FILTERS
// ========================================

/**
 * PURPOSE: Filters for product queries
 * USED IN: Product service, hooks
 */
export interface ProductFilters {
  limit?: number;
  offset?: number;
  featured?: boolean;
  category_id?: number;
  min_rating?: number;
}

// ========================================
// PRODUCT SECTION PROPS
// ========================================

/**
 * PURPOSE: Props for product display sections
 * USED IN: LatestLooks, CustomerFavorites, etc.
 */
export interface ProductSectionProps {
  products: Product[];
  isLoading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
}

/**
 * PURPOSE: Props for shop product section with pagination
 * USED IN: ShopProductSection
 */
export interface ShopProductSectionProps {
  products: Product[];
  currentPage: number;
  totalPages: number;
  isLoading?: boolean;
  error?: Error | null;
  onPageChange: (page: number) => void;
  onRetry?: () => void;
}

/**
 * PURPOSE: Product image for gallery
 * USED IN: ProductImageGallery component
 */
export interface ProductImage {
  id: string;
  src: string;
  alt: string;
}
//  * PURPOSE: Represents a single image from Bagisto
//  */
export interface BagistoImage {
  id: string;
  path: string;
  url: string;
}


/**
 * PURPOSE: Extended product details for product page
 * USED IN: Product detail page components
 * 
 * NOTE: This extends the base Product type
 */

// export interface ProductDetails extends Product {
//   images?: ProductImage[];
//   specs?: Record<string, string>;
//   features?: string[];
//   returns?: string[];
//   stock?: number;
//   sku?: string;
// }

/**
 * PURPOSE: Response from single product query
 */
export interface GetProductByIdResponse {
  product: Product;
}

// // product details page
// export interface ProductImage {
//   id: number;
//   src: string;
//   alt: string;
// }

// export interface ProductSpecs {
//   material: string;
//   width: string;
//   depth: string;
//   height: string;
//   color: string;
//   insideBox: string;
// }

// export interface ProductDetails {
//   id: number;
//   title: string;
//   price: string;
//   oldPrice?: string;
//   description: string;
//   images: ProductImage[];
//   specs: ProductSpecs;
//   features: string[];
//   returns: string[];
// }

// export interface Products {
//   id: number;
//   name: string;
//   price: number;
//   category?: string;
//   image: string;
//   slug?: string;
// }