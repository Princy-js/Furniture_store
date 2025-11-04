"use client";
import React from "react";
import ShopProductCard from '@/components/cards/ShopProductCard';
import { Product } from "@/types";

interface ShopProductProps {
  products: Product[];
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

export default function ShopProductSection({
  products,
  currentPage,
  totalPages,
  isLoading,
  onPageChange,
}: ShopProductProps) {

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  // ✅ Check if this is the last page (less than 8 products)
  const itemsPerPage = 8;
  const isLastPage = products.length < itemsPerPage;

  // ✅ Calculate actual total pages based on products shown
  const actualTotalPages = isLastPage ? currentPage : totalPages;

  // Loading state
  if (isLoading) {
    return (
      <div className="container bg-secondary lg:py-20 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 item-justify-left">
          Explore All Furniture Pieces
        </h2>
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <span className="ml-3 text-primary">Loading products...</span>
        </div>
      </div>
    );
  }

  // ✅ Empty state - Hide pagination completely
  if (products.length === 0) {
    return (
      <div className="container bg-secondary lg:py-20 py-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Explore All Furniture Pieces
        </h2>
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container bg-secondary lg:py-20 py-10">
      {/* Section Title */}
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Explore All Furniture Pieces
      </h2>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ShopProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination - Only show if there are products */}
      <div className="flex justify-center items-center mt-10 space-x-2">
        {/* Previous Button */}
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-md text-sm border ${
            currentPage === 1
              ? "text-gray-400 border-gray-200 bg-gray-100 cursor-not-allowed"
              : "text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
          aria-label="Previous page"
        >
          {/* ✅ Changed arrows to < and > */}
          <span className="hidden sm:inline">Previous</span>
          <span className="inline sm:hidden">&lt;</span>
        </button>

        {/* Page Numbers - ✅ Only show up to actual last page */}
        <div className="flex space-x-1">
          {Array.from({ length: actualTotalPages }, (_, i) => i + 1)
            .slice(
              Math.max(0, currentPage - 2),
              Math.min(actualTotalPages, currentPage + 1)
            )
            .map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 rounded-md border text-sm ${
                  currentPage === page
                    ? "bg-primary text-secondary border-primary"
                    : "border-primary-light text-primary-light hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
        </div>

        {/* Ellipsis - ✅ Only show if there are actually more pages */}
        {actualTotalPages > currentPage + 2 && !isLastPage && (
          <span className="text-gray-500 px-2">...</span>
        )}

        {/* Next Button - ✅ Disabled when on last page */}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={isLastPage}
          className={`px-4 py-2 rounded-md text-sm border ${
            isLastPage
              ? "text-gray-400 border-primary-light bg-secondary cursor-not-allowed"
              : "text-secondary-dark border-primary-light bg-primary hover:bg-primary-light"
          }`}
          aria-label="Next page"
        >
          {/* ✅ Changed arrows to < and > */}
          <span className="hidden sm:inline">Next</span>
          <span className="inline sm:hidden">&gt;</span>
        </button>
      </div>
    </div>
  );
}