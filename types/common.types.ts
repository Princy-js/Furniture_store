// types/common.types.ts

/**
 * PURPOSE: Common/shared types used across the app
 * USED BY: Multiple features
 */

// ========================================
// TESTIMONIALS
// ========================================

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  image: string;
  quote: string;
}

// ========================================
// ROOM CATEGORIES
// ========================================

export interface RoomCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
}

// ========================================
// FEATURES
// ========================================

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// ========================================
// BLOG/JOURNAL
// ========================================

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  slug: string;
}

// ========================================
// FAQ
// ========================================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen?: boolean;
}

// ========================================
// NEWSLETTER
// ========================================

export interface NewsletterFormData {
  email: string;
}

// ========================================
// PAGINATION
// ========================================

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems?: number;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}