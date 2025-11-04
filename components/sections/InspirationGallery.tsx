import React from 'react';
import Image from 'next/image';
import { GalleryImage } from '@/types';

interface InspirationGalleryProps {
  images: GalleryImage[];
}

export default function InspirationGallery({ images }: InspirationGalleryProps) {
  return (
    <div className="py-10 bg-secondary">
      <div className="container">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
          Home Styling Inspirations
        </h2>

        {/* Gallery Grid - Mobile: stacked, Desktop: 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          
          {/* Left Side: 2x2 Grid (4 images) - Takes 2 columns on desktop */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {images.slice(0, 4).map((image) => (
              <div
                key={image.id}
                className="relative aspect-square bg-background-light overflow-hidden group cursor-pointer"
              >
                <Image
                  src={image.image}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="max-width-80 img_w_h, img_w_q2"
                />
              </div>
            ))}
          </div>

          {/* Right Side: 1 Large Image - Takes 3 columns on desktop */}
          {images[4] && (
            <div className="lg:col-span-3 relative h-xl lg:h-auto bg-shadow overflow-hidden group cursor-pointer">
              <Image
                src={images[4].image}
                alt={images[4].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="max-width-80 img_w, img_w_h1"
              />
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}