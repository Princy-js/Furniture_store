// services/product.service.ts
import { apolloClient } from '@/lib/apollo/apollo-client';
import { 
  GET_PRODUCTS, 
  GET_PRODUCTS_WITH_CATEGORY, 
  GET_PRODUCTS_WITH_RATINGS,
  GET_FAVORITE_PRODUCTS,
  GET_PRODUCT_BY_ID,
} from '@/lib/apollo/queries';
import { Product, GetProductsResponse, GetFavoriteProductsResponse, GetProductByIdResponse } from '@/types';
import { ApiError, NetworkError, ValidationError, NotFoundError } from '@/lib/errors';




// ========================================
// TYPES (For better type safety)
// ========================================

/**
 * PURPOSE: Define what filters each method accepts
 * WHY: Type safety + auto-complete in your IDE
 */
interface ProductFilters {
  limit?: number;
  offset?: number;
  featured?: boolean;
  category_id?: number;
  // locale?: string 
}

interface ProductRatingFilters extends ProductFilters {
  min_rating?: number;
}

// ========================================
// SERVICE CLASS
// ========================================

/**
 * Product Service
 * PURPOSE: Handle all product-related API calls
 * RESPONSIBILITY: Only fetching products, no business logic
 */
class ProductService {
  
  // ========================================
  // VALIDATION HELPERS
  // ========================================
  
  /**
   * PURPOSE: Validate limit parameter
   * WHY: Prevent API errors from invalid values
   */
  private validateLimit(limit?: number): void {
    if (limit !== undefined && (limit < 1 || limit > 100)) {
      throw new ValidationError('Limit must be between 1 and 100');
    }
  }

  /**
   * PURPOSE: Validate offset parameter
   * WHY: Prevent negative pagination
   */
  private validateOffset(offset?: number): void {
    if (offset !== undefined && offset < 0) {
      throw new ValidationError('Offset cannot be negative');
    }
  }

  /**
   * PURPOSE: Validate rating parameter
   * WHY: Ratings are 0-5 in most systems
   */
  private validateRating(rating?: number): void {
    if (rating !== undefined && (rating < 0 || rating > 5)) {
      throw new ValidationError('Rating must be between 0 and 5');
    }
  }

  // ========================================
  // ERROR HANDLER
  // ========================================
  
  /**
   * PURPOSE: Centralized error handling
   * WHY: Consistent error messages and logging
   * RETURNS: Proper error type based on what went wrong
   */
  private handleError(error: unknown, context: string): never {
    console.error(`[ProductService] ${context}:`, error);

    // Network errors (no internet, server down)
    if (error instanceof Error && error.message.includes('fetch')) {
      throw new NetworkError('Unable to connect to server');
    }

    // GraphQL errors
    if (error instanceof Error && error.message.includes('GraphQL')) {
      throw new ApiError(`GraphQL Error: ${error.message}`, 400, error);
    }

    // Unknown errors
    if (error instanceof Error) {
      throw new ApiError(error.message, 500, error);
    }

    // Fallback
    throw new ApiError('An unexpected error occurred', 500, error);
  }

  // ========================================
  // PUBLIC METHODS (Your API)
  // ========================================

  /**
   * Get basic products
   * PURPOSE: Fetch products for landing page, simple lists
   * RETURNS: Products with basic fields (id, name, price, image)
   * 
   * EXAMPLE:
   * const products = await productService.getProducts({ limit: 6, featured: true });
   */
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    try {
      // Validate inputs
      this.validateLimit(filters?.limit);
      this.validateOffset(filters?.offset);

      const response = await apolloClient.query<GetProductsResponse>({
        query: GET_PRODUCTS,
        variables: filters || {},
      });
      
      return response.data?.products || [];
      
    } catch (error) {
      return this.handleError(error, 'getProducts');
    }
  }

  /**
   * Get products with category
   * PURPOSE: Fetch products for shop page with category info
   * RETURNS: Products with category and description
   * 
   * EXAMPLE:
   * const products = await productService.getProductsWithCategory({ 
   *   limit: 8, 
   *   offset: 0,
   *   category_id: 5 
   * });
   */
  async getProductsWithCategory(filters?: ProductFilters): Promise<Product[]> {
    try {
      this.validateLimit(filters?.limit);
      this.validateOffset(filters?.offset);

      const response = await apolloClient.query<GetProductsResponse>({
        query: GET_PRODUCTS_WITH_CATEGORY,
        variables: filters || {},
      });
      
      return response.data?.products || [];
      
    } catch (error) {
      return this.handleError(error, 'getProductsWithCategory');
    }
  }

  /**
   * Get products with ratings
   * PURPOSE: Fetch products that need social proof (ratings/reviews)
   * RETURNS: Products with ratings and review counts
   * 
   * EXAMPLE:
   * const topRated = await productService.getProductsWithRatings({ 
   *   min_rating: 4,
   *   limit: 10 
   * });
   */
  async getProductsWithRatings(filters?: ProductRatingFilters): Promise<Product[]> {
    try {
      this.validateLimit(filters?.limit);
      this.validateOffset(filters?.offset);
      this.validateRating(filters?.min_rating);

      const response = await apolloClient.query<GetProductsResponse>({
        query: GET_PRODUCTS_WITH_RATINGS,
        variables: filters || {},
      });
      
      return response.data?.products || [];
      
    } catch (error) {
      return this.handleError(error, 'getProductsWithRatings');
    }
  }

  /**
   * Get favorite products
   * PURPOSE: Fetch user's favorite/wishlist products
   * RETURNS: Products with full details including ratings
   * 
   * EXAMPLE:
   * const favorites = await productService.getFavoriteProducts(10);
   */
  async getFavoriteProducts(limit: number = 10,): Promise<Product[]> {
    try {
      this.validateLimit(limit);

      const response = await apolloClient.query<GetFavoriteProductsResponse>({
        query: GET_FAVORITE_PRODUCTS,
        variables: { limit},
      });
      
      return response.data?.favoriteProducts || [];
      
    } catch (error) {
      return this.handleError(error, 'getFavoriteProducts');
    }
  }


   // services/product.service.ts

/**
 * Get single product by ID
 */
// services/product.service.ts

/**
 * Get single product by ID
 */
async getProductById(id: number,): Promise<Product> {
  try {
    // Validate ID
    if (!id || id < 1) {
      throw new ValidationError('Invalid product ID');
    }

    const response = await apolloClient.query({
      query: GET_PRODUCT_BY_ID,
      variables: { id,},
      fetchPolicy: 'network-only',
    });
    
    // ✅ Type assertion to tell TypeScript the structure
    const data = response.data as { products: Product[] };
    
    console.log('📦 Response Data:', data);
    console.log('📦 Products:', data.products);
    
    // Check if products array exists and has items
    if (!data.products || data.products.length === 0) {
      console.log('❌ No products found');
      throw new NotFoundError('Product', id);
    }
    
    const product = data.products[0];
    console.log('✅ Product Found:', product);
    
    return product;
    
  } catch (error) {
    console.log('❌ Error:', error);
    
    // If it's already our custom error, re-throw it
    if (error instanceof NotFoundError || error instanceof ValidationError) {
      throw error;
    }
    return this.handleError(error, 'getProductById');
  }
}
  // ========================================
  // CONVENIENCE METHODS (Shortcuts)
  // ========================================

  /**
   * Get featured products
   * PURPOSE: Shortcut for featured products with ratings
   * WHY: Commonly used, so make it easy
   */
  async getFeaturedProducts(limit: number = 10): Promise<Product[]> {
    return this.getProductsWithRatings({ featured: true, limit });
  }

  /**
   * Get products by category
   * PURPOSE: Shortcut for category filtering
   * WHY: Commonly used, so make it easy
   */
  async getProductsByCategory(
    categoryId: number, 
    limit: number = 20
  ): Promise<Product[]> {
    return this.getProductsWithCategory({ category_id: categoryId, limit });
  }
}

// ========================================
// EXPORT SINGLETON
// ========================================

/**
 * WHY SINGLETON?
 * - Only one instance needed
 * - Shared across your app
 * - Easy to import and use
 * 
 * USAGE:
 * import { productService } from '@/services/product.service';
 * const products = await productService.getProducts();
 */
export const productService = new ProductService();