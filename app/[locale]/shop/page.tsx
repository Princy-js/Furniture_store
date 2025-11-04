'use client';

import { useState } from 'react';
import { useCategories } from '@/hooks/useCategories';
import { useShopProducts } from '@/hooks/useShopProducts';
import { useFavoriteProducts } from '@/hooks/useFavoriteProducts';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorMessage from '@/components/ui/ErrorMessage';
import CategorySection from "@/components/sections/CategorySection";
import ShopProductSection from "@/components/sections/ShopProductSection";
import ShopFavoriteSection from "@/components/sections/ShopFavoriteSection";
import ShopBanner from "@/components/sections/ShopHeroBanner";
import ShopBannerSection from "@/components/sections/ShopBannerSection";
import { PROMO_BANNERS, SHOP_BANNERS } from "@/constants";

export default function ShopPage() {
  const shop = PROMO_BANNERS[3];
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);

  
  // DATA FETCHING
  const { 
    categories, 
    isLoading: categoriesLoading, 
    error: categoriesError,
    refetch: refetchCategories
  } = useCategories({ status: 1, limit: 20 });

  const {
    products,
    currentPage,
    isLoading: productsLoading,
    error: productsError,
    goToPage,
    refetch: refetchProducts
  } = useShopProducts({ 
    itemsPerPage: 8,
    category_id: selectedCategory
  });

  const {
    favorites,
    isLoading: favoritesLoading,
    error: favoritesError,
    refetch: refetchFavorites
  } = useFavoriteProducts({ limit: 10 });

  // LOADING STATE
  const isLoading = categoriesLoading || productsLoading;
  const hasNoData = categories.length === 0 && products.length === 0;

  if (isLoading && hasNoData) {
    return <LoadingSpinner fullScreen message="Loading shop..." />;
  }


  // ERROR STATE
  // Only show error if critical requests fail (categories AND products)
  if (categoriesError && productsError) {
    return (
      <ErrorMessage
        fullScreen
        title="Unable to load shop"
        message="We're having trouble loading the shop. Please try again."
        onRetry={() => {
          refetchCategories();
          refetchProducts();
          refetchFavorites();
        }}
        onGoHome={() => window.location.href = '/'}
      />
    );
  }
  // RENDER PAGE
   return (
    <>
      <ShopBanner banner={shop} />
      <CategorySection category={categories} />
      <ShopProductSection
        products={products}
        currentPage={currentPage}
        totalPages={10}
        isLoading={productsLoading}
        onPageChange={goToPage}
      />
      <ShopFavoriteSection products={favorites} />
      <ShopBannerSection banner={SHOP_BANNERS} />
    </>
  );
}
