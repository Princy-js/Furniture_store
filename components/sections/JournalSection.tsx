import React from 'react';
import Image from 'next/image';
import { BlogPost } from '@/types';


interface JournalSectionProps {
  posts: BlogPost[];
}

export default function JournalSection({ posts }: JournalSectionProps) {
  return (
    <div className="pt-10 pb-14 bg-secondary">
      <div className="container">
        {/* Flex Layout: Sidebar + Blog Posts */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left Sidebar */}
          <div className="lg:w-1/4 lg:max-w-xs">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 leading-tight">
              From the Journal
            </h2>
            <p className="text-primary-light text-base">
              Tips, trends, and home styling guides curated by our team
            </p>
          </div>

          {/* Right Side - Blog Posts */}
          <div className="flex-1 space-y-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex gap-6 pb-6 border-b border-background-dark last:border-b-0 group cursor-pointer"
              >
                {/* Left: Content */}
                <div className="flex-1 w-[60%]">
                  {/* Date */}
                  <time className="text-sm text-primary-light mb-2 block">
                    {post.date}
                  </time>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-primary-light text-sm mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                {/* Right: Thumbnail Image */}
                <div className="relative w-[40%] aspect-video flex-shrink-0 bg-shadow overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="max-w-3xl 100vw, max-w-6.5 img_w_h, img_w_q"
                  />
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}