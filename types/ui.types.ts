// types/ui.types.ts

/**
 * PURPOSE: UI component types (non-domain specific)
 * USED BY: Reusable UI components
 */

// ========================================
// LOADING STATES
// ========================================

/**
 * Loading spinner sizes
 */
export type SpinnerSize = 'sm' | 'md' | 'lg';

/**
 * Loading spinner props
 */
export interface LoadingSpinnerProps {
  message?: string;
  size?: SpinnerSize;
  fullScreen?: boolean;
}

// ========================================
// ERROR STATES
// ========================================

/**
 * Error message component props
 */
export interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  onGoHome?: () => void;
  fullScreen?: boolean;
}

// ========================================
// EMPTY STATES
// ========================================

/**
 * Empty state component props
 */
export interface EmptyStateProps {
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

// ========================================
// BANNER TYPES
// ========================================

/**
 * Promo banner
 */
export interface PromoBanner {
  id: string;
  title: string;
  description?: string;
  image: string;
  discount?: string;
}

// ========================================
// NAVIGATION
// ========================================

/**
 * Navigation link
 */
export interface NavLink {
  label: string;
  href: string;
}

// ========================================
// GALLERY
// ========================================

/**
 * Gallery image
 */
export interface GalleryImage {
  id: string;
  image: string;
  alt: string;
}