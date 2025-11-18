import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnGroupRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      .from(btnGroupRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.8");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 pt-20 max-w-7xl mx-auto"
    >
      <div className="max-w-4xl relative z-10">
        <h1
          ref={headingRef}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-light-50 leading-tight mb-6"
        >
          Cultivating Ideas <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
            That Last.
          </span>
        </h1>

        <p
          ref={subRef}
          className="text-lg md:text-xl text-light-200 max-w-2xl mb-10 leading-relaxed"
        >
          A sanctuary for timeless insights on creativity, technology, and the human mind.
          Explore deep dives that don't expire with the news cycle.
        </p>

        <div ref={btnGroupRef} className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-4 bg-accent-400 text-navy-900 font-bold rounded hover:bg-light-100 transform hover:-translate-y-1 transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Start Reading
          </button>
          <button className="px-8 py-4 bg-transparent border border-light-200 text-light-100 font-medium rounded hover:border-accent-400 hover:text-accent-400 transition-all duration-200">
            Become a Writer
          </button>
        </div>
      </div>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-gray-700 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
    </section>
  );
};

export default Hero;