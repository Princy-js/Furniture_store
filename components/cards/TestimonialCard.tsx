import React from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-secondary p-6 rounded-none h-full flex gap-6">
      {/* Left Side - Customer Photo */}
      <div className="flex-shrink-0">
        <div className="relative w-20 h-20 rounded-none overflow-hidden">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="20"
          />
        </div>
      </div>

      {/* Right Side - Content */}
      <div className="flex flex-col flex-1">
        {/* Quote */}
        <blockquote className="text-primary-light text-sm md:text-base leading-relaxed mb-4 line-clamp-4 flex-grow">
          "{testimonial.quote}"
        </blockquote>

        {/* Customer Info */}
        <div>
          <p className="font-semibold text-primary text-base">
            {testimonial.name}
          </p>
          <p className="text-primary-medium text-sm">
            {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}