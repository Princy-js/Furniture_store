// app/page.tsx
'use client';

import { useProducts } from '@/hooks/useProducts';
import { useFavoriteProducts } from '@/hooks/useFavoriteProducts';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorMessage from '@/components/ui/ErrorMessage';
import HeroSection from "@/components/sections/HeroSection";
import LatestLooks from "@/components/sections/LatestLooks";
import PromoBanner from "@/components/sections/PromoBanner";
import CustomerFavorites from "@/components/sections/CustomerFavorites";
import AboutSection from "@/components/sections/AboutSection";
import RoomSection from "@/components/sections/RoomSection";
import CTABanner from "@/components/sections/CTABanner";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InspirationGallery from "@/components/sections/InspirationGallery";
import JournalSection from "@/components/sections/JournalSection";
import FAQSection from "@/components/sections/FAQSection";
import {
  ROOM_CATEGORIES,
  GALLERY_IMAGES,
  BLOG_POSTS,
  FAQS,
} from "@/constants";
import { useLocale } from 'next-intl';

export default function Home() {
  const locale = useLocale();
  console.log('🌍 Current Locale in Page:', locale);

  // ========================================
  // DATA FETCHING
  // ========================================
  
  const { 
    products, 
    isLoading: productsLoading, 
    error: productsError, 
    refetch: refetchProducts 
  } = useProducts({ limit: 6 });

  const { 
    favorites, 
    isLoading: favoritesLoading, 
    error: favoritesError, 
    refetch: refetchFavorites 
  } = useFavoriteProducts({ limit: 3 });

  // ========================================
  // LOADING STATE
  // ========================================
  
  const isLoading = productsLoading || favoritesLoading;
  const hasNoData = products.length === 0 && favorites.length === 0;

  if (isLoading && hasNoData) {
    return <LoadingSpinner fullScreen message="Loading products..." />;
  }

  // ========================================
  // ERROR STATE
  // ========================================
  
  // Only show error if BOTH requests fail
  if (productsError && favoritesError) {
    return (
      <ErrorMessage
        fullScreen
        title="Unable to load products"
        message="We're having trouble connecting. Please check your internet and try again."
        onRetry={() => {
          refetchProducts();
          refetchFavorites();
        }}
        onGoHome={() => window.location.href = '/'}
      />
    );
  }

  // ========================================
  // RENDER PAGE
  // ========================================
  
  return (
    <>
      <HeroSection />
      <LatestLooks products={products} />
      <PromoBanner/>
      <CustomerFavorites products={favorites} />
      <AboutSection />
      <RoomSection rooms={ROOM_CATEGORIES} />
      <CTABanner />
      <TestimonialsSection />
      <InspirationGallery images={GALLERY_IMAGES} />
      <JournalSection posts={BLOG_POSTS} />
      <FAQSection faqs={FAQS} />
    </>
  );
}

// "use client";
// import { useProducts } from '@/hooks/useProducts';
// import HeroSection from "@/components/sections/HeroSection";
// import LatestLooks from "@/components/sections/LatestLooks";
// import PromoBanner from "@/components/sections/PromoBanner";
// import CustomerFavorites from "@/components/sections/CustomerFavorites";
// import AboutSection from "@/components/sections/AboutSection";
// import RoomSection from "@/components/sections/RoomSection";
// import CTABanner from "@/components/sections/CTABanner";
// import TestimonialsSection from "@/components/sections/TestimonialsSection";
// import InspirationGallery from "@/components/sections/InspirationGallery";
// import JournalSection from "@/components/sections/JournalSection";
// import FAQSection from "@/components/sections/FAQSection";
// import {
//   PROMO_BANNERS,
//   FEATURES,
//   ROOM_CATEGORIES,
//   TESTIMONIALS,
//   GALLERY_IMAGES,
//   BLOG_POSTS,
//   FAQS,
// } from "@/constants";

// export default function Home() {

//   const heroBanner = PROMO_BANNERS[0];
//   const midYearSale = PROMO_BANNERS[1];
//   const ctaBanner = PROMO_BANNERS[2];

//    const { products, favorites, isLoading, error, refetch } = useProducts();

//     if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading products...</p>
//         </div>
//       </div>
//     );
//   }

//     // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-red-600 mb-4">Error: {error.message}</p>
//           <button
//             onClick={refetch}
//             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>



//       <HeroSection
//         banner={heroBanner}
//         buttonText="Explore the Collection"
//       />

//       {/* ✅ Replace static products with live API data */}
//       <LatestLooks products={products} />

//       <PromoBanner banner={midYearSale} />
//       <CustomerFavorites products={favorites} />
//       <AboutSection features={FEATURES} />
//       <RoomSection rooms={ROOM_CATEGORIES} />
//       <CTABanner
//         banner={ctaBanner}
//         buttonText="Explore the Collection"
//       />
//       <TestimonialsSection testimonials={TESTIMONIALS} />
//       <InspirationGallery images={GALLERY_IMAGES} />
//       <JournalSection posts={BLOG_POSTS} />
//       <FAQSection faqs={FAQS} />
//     </>
//   );
// }
