// //category.service.ts
// import { apolloClient } from '@/lib/apollo/apollo-client';
// import { GET_CATEGORIES } from '@/lib/apollo/queries';
// import { Categories, GetCategoriesResponse } from '@/types';

// /**
//  * Category Service - Uses GraphQL
//  */
// class CategoryService {
//   /**
//    * Fetch categories with optional filters using GraphQL
//    */
//   async getCategories(filters?: {
//     status?: number;
//     name?: string;
//     limit?: number;
//     id?: number;
//   }): Promise<Categories[]> {
//     try {
//       const response = await apolloClient.query<GetCategoriesResponse>({
//         query: GET_CATEGORIES,
//         variables: filters || {},
//       });
      
//       // ✅ Handle potential undefined
//       if (!response.data) {
//         throw new Error('No data returned from GraphQL');
//       }
      
//       return response.data.categories || [];
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//       throw error;
//     }
//   }

//   /**
//    * Get short categories (active, limited)
//    */
//   async getShortCategories(limit?: number): Promise<Categories[]> {
//     return this.getCategories({ status: 1, limit });
//   }

//   /**
//    * Search categories by name
//    */
//   async searchCategories(name: string): Promise<Categories[]> {
//     return this.getCategories({ name, status: 1 });
//   }

//   /**
//    * Get category by ID
//    */
//   async getCategoryById(id: number): Promise<Categories | null> {
//     const results = await this.getCategories({ id });
//     return results[0] || null;
//   }
// }

// export const categoryService = new CategoryService();

// services/category.service.ts
import { apolloClient } from '@/lib/apollo/apollo-client';
import { GET_CATEGORIES } from '@/lib/apollo/queries';
import { Categories, GetCategoriesResponse } from '@/types';
import { ApiError, NetworkError, ValidationError, NotFoundError } from '@/lib/errors';

// ========================================
// TYPES
// ========================================

interface CategoryFilters {
  status?: number;
  name?: string;
  limit?: number;
  id?: number;
  // locale?: string 
}

// ========================================
// SERVICE CLASS
// ========================================

/**
 * Category Service
 * PURPOSE: Handle all category-related API calls
 * RESPONSIBILITY: Only fetching categories, no business logic
 */
class CategoryService {
  
  // ========================================
  // VALIDATION
  // ========================================
  
  private validateLimit(limit?: number): void {
    if (limit !== undefined && (limit < 1 || limit > 100)) {
      throw new ValidationError('Limit must be between 1 and 100');
    }
  }

  private validateStatus(status?: number): void {
    if (status !== undefined && status !== 0 && status !== 1) {
      throw new ValidationError('Status must be 0 (inactive) or 1 (active)');
    }
  }

  // ========================================
  // ERROR HANDLER
  // ========================================
  
  private handleError(error: unknown, context: string): never {
    console.error(`[CategoryService] ${context}:`, error);

    if (error instanceof Error && error.message.includes('fetch')) {
      throw new NetworkError('Unable to connect to server');
    }

    if (error instanceof Error && error.message.includes('GraphQL')) {
      throw new ApiError(`GraphQL Error: ${error.message}`, 400, error);
    }

    if (error instanceof Error) {
      throw new ApiError(error.message, 500, error);
    }

    throw new ApiError('An unexpected error occurred', 500, error);
  }

  // ========================================
  // PUBLIC METHODS
  // ========================================

  /**
   * Get categories
   * PURPOSE: Fetch categories with optional filters
   * RETURNS: Array of categories
   * 
   * EXAMPLE:
   * const categories = await categoryService.getCategories({ status: 1, limit: 10 });
   */
  async getCategories(filters?: CategoryFilters): Promise<Categories[]> {
    try {
      this.validateLimit(filters?.limit);
      this.validateStatus(filters?.status);

      const response = await apolloClient.query<GetCategoriesResponse>({
        query: GET_CATEGORIES,
        variables: filters || {},
      });
      
      return response.data?.categories || [];
      
    } catch (error) {
      return this.handleError(error, 'getCategories');
    }
  }

  /**
   * Get active categories
   * PURPOSE: Shortcut for active categories only
   * WHY: Most common use case
   */
  async getActiveCategories(limit?: number): Promise<Categories[]> {
    return this.getCategories({ status: 1, limit });
  }

  /**
   * Search categories by name
   * PURPOSE: Find categories matching a search term
   * WHY: For search functionality
   */
  async searchCategories(name: string, limit?: number): Promise<Categories[]> {
    if (!name || name.trim().length === 0) {
      throw new ValidationError('Search name cannot be empty');
    }
    return this.getCategories({ name: name.trim(), status: 1, limit });
  }

  /**
   * Get category by ID
   * PURPOSE: Fetch single category
   * RETURNS: Category or null if not found
   * 
   * EXAMPLE:
   * const category = await categoryService.getCategoryById(5);
   */
  async getCategoryById(id: number): Promise<Categories | null> {
    if (!id || id < 1) {
      throw new ValidationError('Invalid category ID');
    }

    try {
      const results = await this.getCategories({ id });
      
      if (results.length === 0) {
        throw new NotFoundError('Category', id);
      }
      
      return results[0];
      
    } catch (error) {
      // If it's already our custom error, re-throw it
      if (error instanceof NotFoundError || error instanceof ValidationError) {
        throw error;
      }
      return this.handleError(error, 'getCategoryById');
    }
  }
}

// ========================================
// EXPORT SINGLETON
// ========================================

export const categoryService = new CategoryService();
