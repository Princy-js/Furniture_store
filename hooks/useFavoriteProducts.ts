// hooks/useFavoriteProducts.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { productService } from '@/services/product.service';
import { ApiError, NetworkError, ValidationError } from '@/lib/errors';
// import { useLocale } from 'next-intl';

// ========================================
// TYPES
// ========================================

interface UseFavoriteProductsOptions {
  limit?: number;
  autoFetch?: boolean;
}

interface UseFavoriteProductsResult {
  favorites: Product[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================

/**
 * useFavoriteProducts Hook
 * PURPOSE: Fetch favorite/wishlist products separately
 * RESPONSIBILITY: Only handle favorites (Single Responsibility!)
 * 
 * WHY SEPARATE HOOK?
 * - Products and favorites have different loading states
 * - You might want to refresh one without the other
 * - Cleaner code (Single Responsibility Principle)
 * 
 * EXAMPLE:
 * const { favorites, isLoading, error } = useFavoriteProducts({ limit: 3 });
 */
export function useFavoriteProducts(
  options: UseFavoriteProductsOptions = {}
): UseFavoriteProductsResult {
  const { 
    limit = 10,
    autoFetch = true 
  } = options;
  
//  const locale = useLocale(); 

  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const fetchFavorites = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await productService.getFavoriteProducts(limit,);
      setFavorites(data);

    } catch (err) {
      if (err instanceof ValidationError) {
        setError(new Error(`Invalid input: ${err.message}`));
      } else if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch favorites. Please try again.'));
      }
      
      console.error('Error fetching favorites:', err);
      
    } finally {
      setIsLoading(false);
    }
  }, [limit]);

  const reset = useCallback(() => {
    setFavorites([]);
    setError(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchFavorites();
    }
  }, [autoFetch, fetchFavorites]);

  return {
    favorites,
    isLoading,
    error,
    refetch: fetchFavorites,
    reset,
  };
}