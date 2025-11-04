// lib/utils/favorites.ts
import { Product, FavoriteProduct } from '@/types';

/**
 * Business Logic - Filtering favorites
 * Separated from API and UI logic
 */
export class FavoritesFilter {
  private readonly minRating = 4;

  /**
   * Filter products with rating >= 4 and has review_count
   */
  filterFavorites(products: Product[]): FavoriteProduct[] {
    return products
      .filter((product): product is Product & { rating: number; review_count: number } => {
        return (
          product.rating !== undefined && 
          product.rating >= this.minRating &&
          product.review_count !== undefined  // ✅ Added check for review_count
        );
      })
      .map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        special_price: product.special_price,  // ✅ Added special_price
        image: product.image,
        category: product.category,
        rating: product.rating,
        review_count: product.review_count,    // ✅ Added review_count
        description: product.description,      // ✅ Added description (optional)
        short_description: product.short_description, // ✅ Added short_description (optional)
      }));
  }

  /**
   * Check if a product qualifies as favorite
   */
  isFavorite(product: Product): boolean {
    return (product.rating ?? 0) >= this.minRating;
  }
}

export const favoritesFilter = new FavoritesFilter();
