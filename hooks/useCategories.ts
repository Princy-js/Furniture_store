// hooks/useCategories.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Categories } from '@/types';
import { categoryService } from '@/services/category.service';
import { ApiError, NetworkError, ValidationError } from '@/lib/errors';
// import { useLocale } from 'next-intl';


// ========================================
// TYPES
// ========================================

interface UseCategoriesOptions {
  status?: number;      // 0 = inactive, 1 = active
  name?: string;        // Search by name
  limit?: number;       // How many to fetch
  id?: number;          // Fetch specific category
  autoFetch?: boolean;  // Fetch on mount?
  
}

interface UseCategoriesResult {
  categories: Categories[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  reset: () => void;
}

// ========================================
// HOOK
// ========================================

/**
 * useCategories Hook
 * PURPOSE: Fetch categories with optional filters
 * 
 * EXAMPLE:
 * const { categories, isLoading } = useCategories({ status: 1, limit: 5 });
 */
export function useCategories(
  options: UseCategoriesOptions = {}
): UseCategoriesResult {
  const { 
    status,
    name,
    limit = 20,
    id,
    autoFetch = true 
  } = options;

  // const locale = useLocale();


  const [categories, setCategories] = useState<Categories[]>([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  /**
   * PURPOSE: Fetch categories from API
   * WHY useCallback: Prevents unnecessary re-renders
   */
  const fetchCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await categoryService.getCategories({
        status,
        name,
        limit,
        id,
        // locale,
      });
      
      setCategories(data);

    } catch (err) {
      if (err instanceof ValidationError) {
        setError(new Error(`Invalid input: ${err.message}`));
      } else if (err instanceof NetworkError) {
        setError(new Error('Connection error. Please check your internet.'));
      } else if (err instanceof ApiError) {
        setError(new Error(`API Error: ${err.message}`));
      } else {
        setError(new Error('Failed to fetch categories. Please try again.'));
      }
      
      console.error('Error fetching categories:', err);
      
    } finally {
      setIsLoading(false);
    }
  }, [status, name, limit, id]); // ✅ Direct dependencies (no JSON.stringify!)

  const reset = useCallback(() => {
    setCategories([]);
    setError(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchCategories();
    }
  }, [autoFetch, fetchCategories]);

  return {
    categories,
    isLoading,
    error,
    refetch: fetchCategories,
    reset,
  };
}



// 'use client';

// import { useState, useEffect } from 'react';
// import { Categories } from '@/types';
// import { categoryService } from '@/services/category.service';

// interface UseCategoriesOptions {
//   status?: number;
//   name?: string;
//   limit?: number;
//   id?: number;
// }

// interface UseCategoriesResult {
//   categories: Categories[];
//   isLoading: boolean;
//   error: Error | null;
//   refetch: () => Promise<void>;
// }

// /**
//  * Custom hook for fetching categories with optional filters
//  */
// export function useCategories(filters?: UseCategoriesOptions): UseCategoriesResult {
//   const [categories, setCategories] = useState<Categories[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<Error | null>(null);

//   const fetchCategories = async () => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       // ✅ Pass filters to service
//       const data = await categoryService.getCategories(filters);
//       setCategories(data);

//     } catch (err) {
//       const errorMessage = err instanceof Error ? err : new Error('Failed to fetch categories');
//       setError(errorMessage);
//       console.error('Error fetching categories:', err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, [JSON.stringify(filters)]); // ✅ Re-fetch when filters change

//   return {
//     categories,
//     isLoading,
//     error,
//     refetch: fetchCategories,
//   };
// }