// hooks/useShopProducts.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { productService } from '@/services/product.service';
import { ApiError, NetworkError } from '@/lib/errors';
// import { useLocale } from 'next-intl';

// ========================================
// TYPES
// ========================================

interface UseShopProductsOptions {
  itemsPerPage?: number;        // Products per page
  initialPage?: number;         // Starting page
  category_id?: number;         // Filter by category
  autoFetch?: boolean;          // Fetch on mount
}

interface UseShopProductsResult {
  products: Product[];
  currentPage: number;
  itemsPerPage: number;
  isLoading: boolean;
  error: Error | null;
  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================

/**
 * useShopProducts Hook
 * PURPOSE: Handle paginated products for shop page
 * FEATURES: Pagination, category filter, loading states
 * 
 * WHY NO totalPages?
 * - Bagisto doesn't return total count in your queries
 * - We'll use "Load More" pattern instead
 * - Or you can add totalCount to your GraphQL query
 * 
 * EXAMPLE:
 * const { 
 *   products, 
 *   currentPage, 
 *   isLoading, 
 *   nextPage, 
 *   prevPage 
 * } = useShopProducts({ itemsPerPage: 8 });
 */
export function useShopProducts(
  options: UseShopProductsOptions = {}
): UseShopProductsResult {
  const { 
    itemsPerPage = 8,
    initialPage = 1,
    category_id,
    autoFetch = true 
  } = options;

  // ========================================
  // STATE
  // ========================================
  // const locale = useLocale();
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  // ========================================
  // FETCH FUNCTION
  // ========================================
  
  /**
   * PURPOSE: Fetch products for current page
   * WHY: Calculates offset automatically based on page
   */
  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Calculate offset based on current page
      const offset = (currentPage - 1) * itemsPerPage;

      const data = await productService.getProductsWithCategory({
        limit: itemsPerPage,
        offset,
        category_id,
      
      });

      setProducts(data);

      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err) {
      if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch products. Please try again.'));
      }
      
      console.error('Error fetching shop products:', err);
      
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, itemsPerPage, category_id]);

  // ========================================
  // PAGINATION FUNCTIONS
  // ========================================
  
  /**
   * PURPOSE: Go to specific page
   * VALIDATION: Page must be >= 1
   */
  const goToPage = useCallback((page: number) => {
    if (page >= 1) {
      setCurrentPage(page);
    }
  }, []);

  /**
   * PURPOSE: Go to next page
   */
  const nextPage = useCallback(() => {
    setCurrentPage(prev => prev + 1);
  }, []);

  /**
   * PURPOSE: Go to previous page
   * VALIDATION: Don't go below page 1
   */
  const prevPage = useCallback(() => {
    setCurrentPage(prev => (prev > 1 ? prev - 1 : 1));
  }, []);

  /**
   * PURPOSE: Reset to initial state
   */
  const reset = useCallback(() => {
    setProducts([]);
    setCurrentPage(initialPage);
    setError(null);
    setIsLoading(false);
  }, [initialPage]);

  // ========================================
  // EFFECTS
  // ========================================
  
  /**
   * PURPOSE: Fetch products when page or filters change
   */
  useEffect(() => {
    if (autoFetch) {
      fetchProducts();
    }
  }, [autoFetch, fetchProducts]);

  // ========================================
  // RETURN
  // ========================================
  
  return {
    products,
    currentPage,
    itemsPerPage,
    isLoading,
    error,
    goToPage,
    nextPage,
    prevPage,
    refetch: fetchProducts,
    reset,
  };
}



// //hooks/useShopProducts.ts
// 'use client';

// import { useState, useEffect } from 'react';
// import { Product } from '@/types';
// import { productService } from '@/services/product.service';

// interface UseShopProductsOptions {
//   itemsPerPage?: number;
// }

// interface UseShopProductsResult {
//   products: Product[];
//   favorites: Product[];
//   currentPage: number;
//   totalPages: number;
//   isLoading: boolean;
//   error: Error | null;
//   goToPage: (page: number) => void;
//   nextPage: () => void;
//   prevPage: () => void;
//   refetch: () => Promise<void>;
// }

// export function useShopProducts(
//   options: UseShopProductsOptions = {}
// ): UseShopProductsResult {
//   const { itemsPerPage = 8 } = options;

//   const [allProducts, setAllProducts] = useState<Product[]>([]);
//   const [favorites, setFavorites] = useState<Product[]>([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<Error | null>(null);

//   useEffect(() => {
//     const fetchFavorites = async () => {
//       try {
//         const favoriteProducts = await productService.getFavoriteProducts(10);
//         setFavorites(favoriteProducts);
//       } catch (err) {
//         console.error('Error fetching favorites:', err);
//       }
//     };

//     fetchFavorites();
//   }, []);

//   // Fetch products when page changes
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setIsLoading(true);
//         setError(null);

//         const offset = (currentPage - 1) * itemsPerPage;

//         const productsData = await productService.getProductsWithCategory({
//           limit: itemsPerPage,
//           offset: offset,
//         });

//         setAllProducts(productsData);

//       } catch (err) {
//         const errorMessage = err instanceof Error 
//           ? err 
//           : new Error('Failed to fetch products');
//         setError(errorMessage);
//         console.error('Error fetching shop products:', err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [currentPage, itemsPerPage]);

//   const totalPages = 10;

//   const goToPage = (page: number) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const nextPage = () => {
//     goToPage(currentPage + 1);
//   };

//   const prevPage = () => {
//     if (currentPage > 1) {
//       goToPage(currentPage - 1);
//     }
//   };

//   const refetch = async () => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const offset = (currentPage - 1) * itemsPerPage;

//       const [productsData, favoritesData] = await Promise.all([
//         productService.getProductsWithCategory({
//           limit: itemsPerPage,
//           offset: offset,
//         }),
//         // ✅ CHANGED: Use getFavoriteProducts
//         productService.getFavoriteProducts(10),
//       ]);

//       setAllProducts(productsData);
//       setFavorites(favoritesData);

//     } catch (err) {
//       const errorMessage = err instanceof Error 
//         ? err 
//         : new Error('Failed to fetch products');
//       setError(errorMessage);
//       console.error('Error fetching shop products:', err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return {
//     products: allProducts,
//     favorites,
//     currentPage,
//     totalPages,
//     isLoading,
//     error,
//     goToPage,
//     nextPage,
//     prevPage,
//     refetch,
//   };
// }