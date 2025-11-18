import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { TRENDING_POSTS } from '../constants';
import BlogCard from './BlogCard';

const TrendingCarousel: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Slide in animation for the whole container
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 400; // Approximate scroll amount
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="trending" ref={sectionRef} className="py-24 bg-navy-800/50 border-y border-navy-800">
      <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col sm:flex-row justify-between items-end gap-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-50 flex items-center gap-3">
          <span className="text-accent-400 text-2xl">#</span> Trending Now
        </h2>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={() => scroll('left')}
            className="p-3 rounded-full border border-navy-700 text-light-200 hover:border-accent-400 hover:text-accent-400 hover:bg-navy-700 transition-all duration-300 group"
            aria-label="Scroll Left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-3 rounded-full border border-navy-700 text-light-200 hover:border-accent-400 hover:text-accent-400 hover:bg-navy-700 transition-all duration-300 group"
            aria-label="Scroll Right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 group-hover:translate-x-0.5 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto pb-10 px-6 gap-6 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
      >
        {/* Spacer for left padding alignment */}
        <div className="w-0 md:w-[calc((100vw-80rem)/2)] flex-shrink-0"></div>

        {TRENDING_POSTS.map((post) => (
          <div key={post.id} className="w-80 md:w-96 flex-shrink-0 snap-start">
            <BlogCard post={post} compact />
          </div>
        ))}
        
        {/* Spacer for right padding */}
        <div className="w-6 md:w-[calc((100vw-80rem)/2)] flex-shrink-0"></div>
      </div>
    </section>
  );
};

export default TrendingCarousel;