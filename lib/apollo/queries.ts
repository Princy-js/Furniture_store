
// lib/apollo/queries.ts
import { gql } from '@apollo/client';

// ========================================
// FRAGMENTS (Reusable field sets)
// ========================================

/**
 * PURPOSE: Basic product fields used everywhere
 * USED IN: Landing page, product cards, etc.
 */
const PRODUCT_BASIC_FIELDS = gql`
  fragment ProductBasicFields on Product {
    id
    name
    price
    special_price
    image
  }
`;

/**
 * PURPOSE: Product fields with category info
 * USED IN: Shop page where we need to show category
 */
const PRODUCT_WITH_CATEGORY_FIELDS = gql`
  fragment ProductWithCategoryFields on Product {
    ...ProductBasicFields
    category
    description
  }
  ${PRODUCT_BASIC_FIELDS}
`;

/**
 * PURPOSE: Product fields with ratings & reviews
 * USED IN: Favorite products, featured products
 */
const PRODUCT_WITH_RATINGS_FIELDS = gql`
  fragment ProductWithRatingsFields on Product {
    ...ProductWithCategoryFields
    rating
    review_count
    short_description
  }
  ${PRODUCT_WITH_CATEGORY_FIELDS}
`;

// ========================================
// CATEGORY QUERIES
// ========================================

/**
 * PURPOSE: Fetch categories with optional filters
 * USED IN: Navigation, category pages
 */
export const GET_CATEGORIES = gql`
  query GetCategories(
    $status: Int
    $name: String
    $limit: Int
    $id: Int
  ) {
    categories(
      status: $status
      name: $name
      limit: $limit
      id: $id
    ) {
      id
      name
      description
      image
    }
  }
`;

// ========================================
// PRODUCT QUERIES
// ========================================

/**
 * PURPOSE: Basic products for landing page
 * FIELDS: Only essential fields (id, name, price, image)
 * WHEN TO USE: Product cards, simple listings
 */
export const GET_PRODUCTS = gql`
  query GetProducts(
    $limit: Int
    $offset: Int
    $featured: Boolean
    $category_id: Int
  ) {
    products(
      limit: $limit
      offset: $offset
      featured: $featured
      category_id: $category_id
    ) {
      ...ProductBasicFields
    }
  }
  ${PRODUCT_BASIC_FIELDS}
`;

/**
 * PURPOSE: Products with category for shop page
 * FIELDS: Basic fields + category + description
 * WHEN TO USE: Shop page, filtered product lists
 */
export const GET_PRODUCTS_WITH_CATEGORY = gql`
  query GetProductsWithCategory(
    $limit: Int
    $offset: Int
    $category_id: Int
  ) {
    products(
      limit: $limit
      offset: $offset
      category_id: $category_id
    ) {
      ...ProductWithCategoryFields
    }
  }
  ${PRODUCT_WITH_CATEGORY_FIELDS}
`;

/**
 * PURPOSE: Products with ratings for favorites section
 * FIELDS: Category fields + rating + review_count
 * WHEN TO USE: Featured products, favorites, products needing social proof
 */
export const GET_PRODUCTS_WITH_RATINGS = gql`
  query GetProductsWithRatings(
    $limit: Int
    $featured: Boolean
    $category_id: Int
    $min_rating: Float
  ) {
    products(
      limit: $limit
      featured: $featured
      category_id: $categoryId
      min_rating: $min_rating
    ) {
      ...ProductWithRatingsFields
    }
  }
  ${PRODUCT_WITH_RATINGS_FIELDS}
`;

/**
 * PURPOSE: Fetch favorite/wishlist products
 * FIELDS: Full product details with ratings
 * WHEN TO USE: Favorites page, wishlist
 */
export const GET_FAVORITE_PRODUCTS = gql`
  query GetFavoriteProducts(
  $limit: Int
  ) {
    favoriteProducts(
    limit: $limit
    ) {
      ...ProductWithRatingsFields
    }
  }
  ${PRODUCT_WITH_RATINGS_FIELDS}
`;

/**
 * PURPOSE: Single product details
 * FIELDS: All available product fields
 * WHEN TO USE: Product detail page
 * NOTE: Uses same fields as favorites (can extend if needed)
 */
export const GET_PRODUCT_DETAILS = gql`
  query GetProductDetails(
  $productId: Int!
  ) {
    
    products(
    id: $productId
    ) {
      ...ProductWithRatingsFields
    }
  }
  ${PRODUCT_WITH_RATINGS_FIELDS}
`;

export const GET_PRODUCT_BY_ID = gql`
  query GetProductById(
  $id: Int!
  ) {
    
    products(
    id: $id, 
    limit: 1,
    ) {
      id
      name
      price
      special_price
      image
      images {
        id
        path
        url
      }
      category
      rating
      review_count
      description
      short_description
    }
  }
`;