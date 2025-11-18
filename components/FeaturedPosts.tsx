import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_POSTS } from '../constants';
import BlogCard from './BlogCard';

const FeaturedPosts: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // Heading Animation
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      });

      // Cards Animation (Staggered Zoom)
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
          scale: 0.9,
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.2)"
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div ref={headingRef}>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-light-50 mb-4">
            Featured Stories
          </h2>
          <div className="h-1 w-20 bg-accent-400 rounded"></div>
        </div>
        <a href="#" className="hidden md:block text-accent-400 hover:text-accent-500 font-medium mt-4 md:mt-0">
          View All Posts &rarr;
        </a>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURED_POSTS.map((post) => (
          <div key={post.id} className="h-full">
            <BlogCard post={post} />
          </div>
        ))}
      </div>

      <div className="mt-8 text-center md:hidden">
        <a href="#" className="text-accent-400 font-medium">
          View All Posts &rarr;
        </a>
      </div>
    </section>
  );
};

export default FeaturedPosts;