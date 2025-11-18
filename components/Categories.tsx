import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { CATEGORIES } from '../constants';

const Categories: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.children;
      if (cards) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="categories" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-50 mb-4">Explore by Category</h2>
        <p className="text-light-200 max-w-2xl mx-auto">
          Dive into specific topics designed to help you grow, build, and think clearly.
        </p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => (
          <a 
            key={cat.id} 
            href={`#category-${cat.id}`}
            className="group p-8 bg-navy-800 border border-navy-700 rounded-lg hover:border-accent-400 transition-colors duration-300 flex flex-col items-start"
          >
            <div className="flex justify-between w-full items-center mb-4">
              <h3 className="text-xl font-bold text-light-50 group-hover:text-accent-400 transition-colors">
                {cat.name}
              </h3>
              <span className="text-xs font-mono bg-navy-900 text-accent-400 px-2 py-1 rounded">
                {cat.count}
              </span>
            </div>
            <p className="text-sm text-light-300 mb-4">
              {cat.description}
            </p>
            <span className="text-accent-400 text-sm font-medium group-hover:translate-x-2 transition-transform duration-300">
              Browse &rarr;
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Categories;