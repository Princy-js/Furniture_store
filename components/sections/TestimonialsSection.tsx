"use client"

import React, { useRef } from 'react';
import TestimonialCard from '@/components/cards/TestimonialCard';
import { Testimonial } from '@/types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Swiper as SwiperType } from 'swiper';
import { useTranslations } from 'next-intl';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const t = useTranslations('testimonials');

  // Get testimonials from translations
  const testimonials: Testimonial[] = t.raw('customers');

  return (
    <div className="py-10 bg-secondary">
      <div className="container">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            {t('title')}
          </h2>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-10 h-10 rounded-none bg-seconadry border border-primary-light flex items-center justify-center hover:bg-secondary-dark transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-primary-medium" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-10 h-10 rounded-none bg-primary text-secondary flex items-center justify-center hover:bg-primary-medium transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="!pb-4"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

// "use client"

// import React, { useRef } from 'react';
// import TestimonialCard from '@/components/cards/TestimonialCard';
// import { Testimonial } from '@/types';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import type { Swiper as SwiperType } from 'swiper';

// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/navigation';

// interface TestimonialsSectionProps {
//   testimonials: Testimonial[];
// }

// export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
//   const swiperRef = useRef<SwiperType | null>(null);

//   return (
//     <div className="py-10 bg-secondary">
//       <div className="container">
//         {/* Header with Navigation */}
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-3xl md:text-4xl font-bold text-primary">
//             What Our Customers Say
//           </h2>

//           {/* Navigation Arrows */}
//           <div className="flex gap-2">
//             <button
//               onClick={() => swiperRef.current?.slidePrev()}
//               className="w-10 h-10 rounded-none bg-seconadry border border-primary-light flex items-center justify-center hover:bg-secondary-dark transition-colors"
//               aria-label="Previous testimonial"
//             >
//               <ChevronLeft size={20} className="text-primary-medium" />
//             </button>
//             <button
//               onClick={() => swiperRef.current?.slideNext()}
//               className="w-10 h-10 rounded-none bg-primary text-secondary flex items-center justify-center hover:bg-primary-medium transition-colors"
//               aria-label="Next testimonial"
//             >
//               <ChevronRight size={20} />
//             </button>
//           </div>
//         </div>

//         {/* Swiper Carousel */}
//         <Swiper
//           onSwiper={(swiper) => {
//             swiperRef.current = swiper;
//           }}
//           modules={[Navigation]}
//           spaceBetween={24}
//           slidesPerView={1}
//           breakpoints={{
//             640: {
//               slidesPerView: 2,
//               spaceBetween: 24,
//             },
//             1024: {
//               slidesPerView: 3,
//               spaceBetween: 24,
//             },
//           }}
//           className="!pb-4"
//         >
//           {testimonials.map((testimonial) => (
//             <SwiperSlide key={testimonial.id}>
//               <TestimonialCard testimonial={testimonial} />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   );
// }