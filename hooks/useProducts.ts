'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { productService } from '@/services/product.service';
import { ApiError, NetworkError, ValidationError } from '@/lib/errors';
// import { useLocale } from 'next-intl'; // ✅ Added — for current language

// ========================================
// TYPES
// ========================================
interface UseProductsOptions {
  limit?: number;
  offset?: number;
  featured?: boolean;
  category_id?: number;
  autoFetch?: boolean;
}

interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================
export function useProducts(options: UseProductsOptions = {}): UseProductsResult {
  const {
    limit = 10,
    offset = 0,
    featured,
    category_id,
    autoFetch = true,
  } = options;

  // ✅ Get current locale from next-intl
  // const locale = useLocale(); // gives 'en', 'hi', 'ml', 'ta', 'ar'

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  // ========================================
  // FETCH FUNCTION
  // ========================================
  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // ✅ Include locale when calling API
      const data = await productService.getProducts({
        limit,
        offset,
        featured,
        category_id,
      });

      setProducts(data);
    } catch (err) {
      if (err instanceof ValidationError) {
        setError(new Error(`Invalid input: ${err.message}`));
      } else if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch products. Please try again.'));
      }
      console.error('Error fetching products:', err);
    } finally {
      setIsLoading(false);
    }
  }, [limit, offset, featured, category_id,]); // ✅ Add locale dependency

  // ========================================
  // RESET FUNCTION
  // ========================================
  const reset = useCallback(() => {
    setProducts([]);
    setError(null);
    setIsLoading(false);
  }, []);

  // ========================================
  // EFFECTS
  // ========================================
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
    isLoading,
    error,
    refetch: fetchProducts,
    reset,
  };
}


// // hooks/useProducts.ts
// 'use client';

// import { useState, useEffect, useCallback } from 'react';
// import { Product } from '@/types';
// import { productService } from '@/services/product.service';
// import { ApiError, NetworkError, ValidationError } from '@/lib/errors';
// import { useLocale } from 'next-intl' 

// // ========================================
// // TYPES
// // ========================================

// /**
//  * PURPOSE: Define what options this hook accepts
//  * WHY: Type safety + clear documentation
//  */
// interface UseProductsOptions {
//   limit?: number;           // How many products to fetch
//   offset?: number;          // For pagination
//   featured?: boolean;       // Only featured products?
//   category_id?: number;     // Filter by category
//   autoFetch?: boolean;      // Fetch on mount? (default: true)
// }

// /**
//  * PURPOSE: Define what this hook returns
//  * WHY: Know exactly what you can use
//  */
// interface UseProductsResult {
//   products: Product[];
//   isLoading: boolean;
//   error: Error | null;
//   refetch: () => Promise<void>;
//   reset: () => void;
// }

// // ========================================
// // HOOK
// // ========================================

// /**
//  * useProducts Hook
//  * PURPOSE: Fetch basic products (for landing page, product cards)
//  * RESPONSIBILITY: Only handle products (not favorites)
//  * 
//  * EXAMPLE:
//  * const { products, isLoading, error, refetch } = useProducts({ 
//  *   limit: 6, 
//  *   featured: true 
//  * });
//  */
// export function useProducts(options: UseProductsOptions = {}): UseProductsResult {
//   const { 
//     limit = 10,           // Default: 10 products
//     offset = 0,           // Default: start from beginning
//     featured,             // Optional
//     category_id,          // Optional
//     autoFetch = true      // Default: fetch on mount
//   } = options;

//   // ========================================
//   // STATE
//   // ========================================
  
//   const [products, setProducts] = useState<Product[]>([]);
//   const [isLoading, setIsLoading] = useState(autoFetch); // Only loading if autoFetch
//   const [error, setError] = useState<Error | null>(null);

//   // ========================================
//   // FETCH FUNCTION
//   // ========================================
  
//   /**
//    * PURPOSE: Fetch products from API
//    * WHY: Wrapped in useCallback to prevent unnecessary re-renders
//    */
//   const fetchProducts = useCallback(async () => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const data = await productService.getProducts({
//         limit,
//         offset,
//         featured,
//         category_id,
//       });
      
//       setProducts(data);

//     } catch (err) {
//       // Handle different error types
//       if (err instanceof ValidationError) {
//         setError(new Error(`Invalid input: ${err.message}`));
//       } else if (err instanceof NetworkError) {
//         setError(new Error('Connection error. Please check your internet.'));
//       } else if (err instanceof ApiError) {
//         setError(new Error(`API Error: ${err.message}`));
//       } else {
//         setError(new Error('Failed to fetch products. Please try again.'));
//       }
      
//       console.error('Error fetching products:', err);
      
//     } finally {
//       setIsLoading(false);
//     }
//   }, [limit, offset, featured, category_id]); // Re-fetch when these change

//   // ========================================
//   // RESET FUNCTION
//   // ========================================
  
//   /**
//    * PURPOSE: Clear all data (useful for cleanup)
//    * WHY: Sometimes you need to reset to initial state
//    */
//   const reset = useCallback(() => {
//     setProducts([]);
//     setError(null);
//     setIsLoading(false);
//   }, []);

//   // ========================================
//   // EFFECTS
//   // ========================================
  
//   /**
//    * PURPOSE: Auto-fetch on mount if enabled
//    * WHY: Most common use case is to fetch immediately
//    */
//   useEffect(() => {
//     if (autoFetch) {
//       fetchProducts();
//     }
//   }, [autoFetch, fetchProducts]);

//   // ========================================
//   // RETURN
//   // ========================================
  
//   return {
//     products,
//     isLoading,
//     error,
//     refetch: fetchProducts,  // Manual refetch
//     reset,                   // Manual reset
//   };
// }

