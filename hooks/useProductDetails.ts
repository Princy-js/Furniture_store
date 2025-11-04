// hooks/useProductDetails.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { productService } from '@/services/product.service';
import { ApiError, NetworkError, ValidationError, NotFoundError } from '@/lib/errors';
// import { useLocale } from 'next-intl';


// ========================================
// TYPES
// ========================================

interface UseProductDetailsOptions {
  productId: number;
  autoFetch?: boolean;
}

interface UseProductDetailsResult {
  product: Product | null;
  isLoading: boolean;
  error: Error | null;
  notFound: boolean;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================

/**
 * useProductDetails Hook
 * PURPOSE: Fetch single product details by ID
 * USED IN: Product detail page
 * 
 * EXAMPLE:
 * const { product, isLoading, error, notFound } = useProductDetails({ 
 *   productId: 123 
 * });
 */
export function useProductDetails(
  options: UseProductDetailsOptions
): UseProductDetailsResult {
  const { 
    productId,
    autoFetch = true 
  } = options;

  // const locale = useLocale();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);
  const [notFound, setNotFound] = useState(false);

  /**
   * PURPOSE: Fetch product details from API
   */
  const fetchProductDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setNotFound(false);

      const data = await productService.getProductById(productId,);
      setProduct(data);

    } catch (err) {
      // Handle specific error types
      if (err instanceof NotFoundError) {
        setNotFound(true);
        setError(new Error('Product not found'));
      } else if (err instanceof ValidationError) {
        setError(new Error(`Invalid product ID: ${productId}`));
      } else if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch product details. Please try again.'));
      }
      
      console.error('Error fetching product details:', err);
      
    } finally {
      setIsLoading(false);
    }
  }, [productId]);

  /**
   * PURPOSE: Reset to initial state
   */
  const reset = useCallback(() => {
    setProduct(null);
    setError(null);
    setNotFound(false);
    setIsLoading(false);
  }, []);

  /**
   * PURPOSE: Auto-fetch on mount or when productId changes
   */
  useEffect(() => {
    if (autoFetch && productId) {
      fetchProductDetails();
    }
  }, [autoFetch, productId, fetchProductDetails]);

  return {
    product,
    isLoading,
    error,
    notFound,
    refetch: fetchProductDetails,
    reset,
  };
}