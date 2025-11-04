// app/products/[id]/page.tsx
'use client';

import { use } from 'react';
import { useProductDetails } from '@/hooks/useProductDetails';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorMessage from '@/components/ui/ErrorMessage';
import ProductSection from '@/components/sections/ProductdetailsSection';
import ProductFavoriteSection from '@/components/sections/ProductFavoriteSection';

export default function ProductPage({ 
  params 
  }: { 
  params: Promise<{ id: string }> 
  }) {

  // UNWRAP PARAMS
  const unwrappedParams = use(params);
  const productId = parseInt(unwrappedParams.id);


  // DATA FETCHING
  const { 
    product, 
    isLoading, 
    error, 
    notFound,
    refetch 
  } = useProductDetails({ 
    productId 
  });

 
  // LOADING STATE
  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading product..." />;
  }
  // NOT FOUND STATE
  if (notFound || (!isLoading && !product)) {
    return (
      <ErrorMessage
        fullScreen
        title="Product Not Found"
        message={`Product with ID ${productId} doesn't exist or has been removed.`}
        onGoHome={() => window.location.href = '/shop'}
      />
    );
  }
  // ERROR STATE
  if (error) {
    return (
      <ErrorMessage
        fullScreen
        title="Unable to Load Product"
        message={error.message}
        onRetry={refetch}
        onGoHome={() => window.location.href = '/shop'}
      />
    );
  }
  // RENDER PRODUCT
  if (!product) return null;

  return (
    <>
      <ProductSection product={product} />
      <ProductFavoriteSection />
    </>  
   
  );
}
