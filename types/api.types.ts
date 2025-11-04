// types/api.types.ts

/**
 * PURPOSE: API response types
 * USED BY: Services, hooks
 */

import { Product } from './product.types';
import { Category } from './category.types';

// ========================================
// BAGISTO API RESPONSES
// ========================================

/**
 * Generic Bagisto API response wrapper
 * PURPOSE: Standard response structure from Bagisto
 */
export interface BagistoApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    current_page?: number;
    last_page?: number;
  };
}

// ========================================
// GRAPHQL RESPONSES
// ========================================

/**
 * Generic GraphQL response wrapper
 * PURPOSE: Standard GraphQL response structure
 */
export interface GraphQLResponse<T> {
  data: T;
}

/**
 * Product query responses
 */
export interface GetProductsResponse {
  products: Product[];
}

export interface GetFavoriteProductsResponse {
  favoriteProducts: Product[];
}

/**
 * Category query responses
 */
export interface GetCategoriesResponse {
  categories: Category[];
}

// ========================================
// API ERROR TYPES
// ========================================

/**
 * PURPOSE: Standardized error structure
 * USED IN: Error handling across the app
 */
export interface ApiErrorResponse {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}