import React from "react";
import Image from "next/image";
import { Categories } from "@/types";

interface CategoryCardProps {
  category: Categories;
}

export default function CategoryCard({ category }: CategoryCardProps) {
   const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, '').trim();
  };
  return (
    <div className="relative group w-full max-w-sm cursor-pointer rounded-none">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square rounded-none shadow-md mx-1 lg:mr-4">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="rounded-none transition-transform duration-400 group-hover:scale-110"
        />

        {/* Hover Overlay with Description */}
        <div className="absolute inset-0 bg-shadow opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center px-4 text-center">
          <p className="text-secondary text-xs md:text-sm leading-snug">
            {/* {category.description} */}
            {stripHtml(category.description)}
          </p>
        </div>
      </div>

      {/* Category Name (Always Visible Below Image) */}
      <div className="text-center mt-3">
        <h3 className="text-xs sm:text-sm lg:text-base font-normal text-primary-light mb-2">
          {category.name}
        </h3>
      </div>
    </div>
  );
}
