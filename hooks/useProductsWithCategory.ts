// hooks/useProductsWithCategory.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { productService } from '@/services/product.service';
import { ApiError, NetworkError, ValidationError } from '@/lib/errors';
// import { useLocale } from 'next-intl';



// ========================================
// TYPES
// ========================================

interface UseProductsWithCategoryOptions {
  limit?: number;
  offset?: number;
  category_id?: number;
  autoFetch?: boolean;
}

interface UseProductsWithCategoryResult {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================

/**
 * useProductsWithCategory Hook
 * PURPOSE: Fetch products WITH category info
 * USED IN: Sections that need to display product category
 * 
 * EXAMPLE:
 * const { products, isLoading } = useProductsWithCategory({ limit: 20 });
 */
export function useProductsWithCategory(
  options: UseProductsWithCategoryOptions = {}
): UseProductsWithCategoryResult {
  const { 
    limit = 10,
    offset = 0,
    category_id,
    autoFetch = true 
  } = options;

  // const locale = useLocale(); 
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  /**
   * PURPOSE: Fetch products with category from API
   */
  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await productService.getProductsWithCategory({
        limit,
        offset,
        category_id,
      });
      
      setProducts(data);

    } catch (err) {
      // Handle specific error types
      if (err instanceof ValidationError) {
        setError(new Error(`Invalid input: ${err.message}`));
      } else if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch products. Please try again.'));
      }
      
      console.error('Error fetching products with category:', err);
      
    } finally {
      setIsLoading(false);
    }
  }, [limit, offset, category_id]);

  /**
   * PURPOSE: Reset to initial state
   */
  const reset = useCallback(() => {
    setProducts([]);
    setError(null);
    setIsLoading(false);
  }, []);

  /**
   * PURPOSE: Auto-fetch on mount
   */
  useEffect(() => {
    if (autoFetch) {
      fetchProducts();
    }
  }, [autoFetch, fetchProducts]);

  return {
    products,
    isLoading,
    error,
    refetch: fetchProducts,
    reset,
  };
}