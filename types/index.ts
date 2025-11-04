// types/index.ts

/**
 * PURPOSE: Central export point for all types
 * WHY: Import from one place: import { Product, Category } from '@/types'
 */

// ========================================
// PRODUCT TYPES
// ========================================
export type {
  Product,
  ProductFilters,
  ProductSectionProps,
  ShopProductSectionProps,
  ProductImage,        
  ProductDetails,      
  GetProductByIdResponse,
   
  // ProductDetails,
  // ProductSpecs,
  // ProductImage,
  // Products
} from './product.types';

// ========================================
// CATEGORY TYPES
// ========================================
export type {
  Category,
  Categories, // Backward compatibility
  CategoryFilters,
  CategorySectionProps,
} from './category.types';

export { CategoryStatus } from './category.types';

// ========================================
// API TYPES
// ========================================
export type {
  BagistoApiResponse,
  GraphQLResponse,
  GetProductsResponse,
  GetFavoriteProductsResponse,
  GetCategoriesResponse,
  ApiErrorResponse,
} from './api.types';

// ========================================
// UI TYPES
// ========================================
export type {
  SpinnerSize,
  LoadingSpinnerProps,
  ErrorMessageProps,
  EmptyStateProps,
  PromoBanner,
  NavLink,
  GalleryImage,
} from './ui.types';

// ========================================
// COMMON TYPES
// ========================================
export type {
  Testimonial,
  RoomCategory,
  Feature,
  BlogPost,
  FAQ,
  NewsletterFormData,
  PaginationMeta,
  PaginatedResponse,
} from './common.types';


// types/index.ts

// // ========================================
// // BAGISTO API RESPONSE TYPES
// // ========================================

// export interface BagistoApiResponse<T> {
//   data: T;
//   meta?: {
//     total?: number;
//     current_page?: number;
//     last_page?: number;
//   };
// }

// export interface GraphQLResponse<T> {
//   data: T;
// }

// // ========================================
// // PRODUCT TYPES
// // ========================================

// /**
//  * Base Product Type
//  * PURPOSE: Main product interface from Bagisto GraphQL
//  * USED BY: All product queries
//  */
// export interface Product {
//   id: number;
//   name: string;
//   price: number;
//   special_price?: number | null;  // ✅ Can be null from API
//   image: string;
//   category?: string | null;       // ✅ Can be null
//   rating?: number | null;         // ✅ Can be null or undefined
//   review_count?: number | null;   // ✅ Can be null or undefined
//   description?: string | null;    // ✅ Can be null
//   short_description?: string | null; // ✅ Can be null
// }

// /**
//  * ✅ REMOVED: ShopProduct and FavoriteProduct
//  * WHY: They caused type conflicts
//  * SOLUTION: Use Product everywhere with optional fields
//  */

// // ========================================
// // CATEGORY TYPES
// // ========================================

// export interface Categories {
//   id: number;
//   name: string;
//   image: string;
//   description: string;
// }

// // ========================================
// // GRAPHQL RESPONSE TYPES
// // ========================================

// export interface GetCategoriesResponse {
//   categories: Categories[];
// }

// export interface GetProductsResponse {
//   products: Product[];
// }

// export interface GetFavoriteProductsResponse {
//   favoriteProducts: Product[];
// }

// // ========================================
// // COMPONENT PROP TYPES
// // ========================================

// /**
//  * PURPOSE: Define props for product sections
//  * WHY: Reusable across components
//  */
// export interface ProductSectionProps {
//   products: Product[];
//   isLoading?: boolean;
//   error?: Error | null;
//   onRetry?: () => void;
// }

// /**
//  * PURPOSE: Props for category section
//  */
// export interface CategorySectionProps {
//   category: Categories[];
//   isLoading?: boolean;
//   error?: Error | null;
//   selectedCategory?: number;
//   onCategorySelect?: (categoryId: number | undefined) => void;
//   onRetry?: () => void;
// }

// /**
//  * PURPOSE: Props for shop product section with pagination
//  */
// export interface ShopProductSectionProps {
//   products: Product[];
//   currentPage: number;
//   itemsPerPage: number;
//   isLoading?: boolean;
//   error?: Error | null;
//   onPageChange: (page: number) => void;
//   onNextPage: () => void;
//   onPrevPage: () => void;
//   onRetry?: () => void;
//   hasMore?: boolean;  // ✅ For knowing if there are more products
// }

// // ========================================
// // TESTIMONIAL TYPES
// // ========================================

// export interface Testimonial {
//   id: string;
//   name: string;
//   location: string;
//   image: string;
//   quote: string;
// }

// // ========================================
// // ROOM CATEGORY TYPES
// // ========================================

// export interface RoomCategory {
//   id: string;
//   title: string;
//   description: string;
//   image: string;
//   slug: string;
// }

// // ========================================
// // FEATURE TYPES
// // ========================================

// export interface Feature {
//   id: string;
//   icon: string;
//   title: string;
//   description: string;
// }

// // ========================================
// // BLOG/JOURNAL TYPES
// // ========================================

// export interface BlogPost {
//   id: string;
//   title: string;
//   excerpt: string;
//   image: string;
//   date: string;
//   slug: string;
// }

// // ========================================
// // FAQ TYPES
// // ========================================

// export interface FAQ {
//   id: string;
//   question: string;
//   answer: string;
//   isOpen?: boolean;
// }

// // ========================================
// // NAVIGATION TYPES
// // ========================================

// export interface NavLink {
//   label: string;
//   href: string;
// }

// // ========================================
// // GALLERY IMAGE TYPES
// // ========================================

// export interface GalleryImage {
//   id: string;
//   image: string;
//   alt: string;
// }

// // ========================================
// // PROMO BANNER TYPES
// // ========================================

// export interface PromoBanner {
//   id: string;
//   title: string;
//   description?: string;
//   image: string;
//   discount?: string;
// }

// // ========================================
// // NEWSLETTER TYPES
// // ========================================

// export interface NewsletterFormData {
//   email: string;
// }
