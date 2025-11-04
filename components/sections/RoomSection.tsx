import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { RoomCategory } from '@/types';

interface RoomsSectionProps {
  rooms: RoomCategory[];
}

export default function RoomsSection({ rooms }: RoomsSectionProps) {
  return (
    <div className="pt-14 pb-10 bg-secondary">
     
      <div className="container">
        {/* Main Grid: Title LEFT, Cards RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* LEFT: Section Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                Explore by Room
              </h2>
              <p className="text-primary-light text-lg leading-relaxed">
                Browse thoughtfully curated furniture for every corner of your home
              </p>
            </div>
          </div>

          {/* RIGHT: Room Cards Stack */}
          <div className="xs:col-span-8 sm:col-span-8 md:col-span-8 lg:col-span-8 space-y-12 lg:space-y-16">
            {rooms.map((room, index) => (
              <div
                key={room.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-6 lg:gap-8 items-center`}
              >
                {/* Image */}
                <div className="relative w-full lg:w-2/3 h-40 md:h-62 rounded-none overflow-hidden shadow-sm">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="max-width:80 img_w, img_w_h2"
                  />
                </div>

                {/* Text Content */}
                <div className="flex flex-col justify-center w-full lg:w-1/3 px-2">
                  <h3 className="text-xl md:text-3xl font-bold text-primary mb-3">
                    {room.title}
                  </h3>
                  <p className="text-primary-light text-base md:text-lg mb-5 leading-relaxed">
                    {room.description}
                  </p>

                  <button className="inline-flex items-center gap-2 text-primary font-medium group self-start">
                    <span className="border-b-2 border-primary pb-1 transition-colors group-hover:border-primary-medium">
                      Browse Category
                    </span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}