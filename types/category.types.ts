// types/category.types.ts

/**
 * PURPOSE: All category-related types
 * USED BY: Category services, hooks, components
 */

// ========================================
// BASE CATEGORY TYPE
// ========================================

/**
 * Category from Bagisto GraphQL
 * PURPOSE: Main category interface
 */
export interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
}

// Keep old name for backward compatibility
export type Categories = Category;

// ========================================
// CATEGORY FILTERS
// ========================================

/**
 * PURPOSE: Filters for category queries
 * USED IN: Category service, hooks
 */
export interface CategoryFilters {
  status?: number;
  name?: string;
  limit?: number;
  id?: number;
}

// ========================================
// CATEGORY ENUMS
// ========================================

/**
 * PURPOSE: Category status values
 * WHY: Type-safe status codes
 */
export enum CategoryStatus {
  INACTIVE = 0,
  ACTIVE = 1,
}

// ========================================
// CATEGORY SECTION PROPS
// ========================================

/**
 * PURPOSE: Props for category display sections
 * USED IN: CategorySection
 */
export interface CategorySectionProps {
  category: Category[];
  isLoading?: boolean;
  error?: Error | null;
  selectedCategory?: number;
  onCategorySelect?: (categoryId: number | undefined) => void;
  onRetry?: () => void;
}