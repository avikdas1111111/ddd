import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Image / Visual Side */}
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-4 border border-navy-700 rounded-lg z-0 transform translate-x-4 translate-y-4"></div>
          <div className="relative z-10 overflow-hidden rounded-lg shadow-2xl">
             <img 
              ref={imageRef}
              src="https://picsum.photos/800/600?random=9" 
              alt="Writer working in a quiet space" 
              className="w-full h-auto object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Content Side */}
        <div ref={textRef} className="order-1 md:order-2">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-light-50 mb-6 relative inline-block">
            Not Just Another <br />
            <span className="text-accent-400">Content Feed.</span>
          </h2>
          
          <div className="space-y-6 text-light-200 text-lg leading-relaxed">
            <p>
              In an age of algorithm-driven noise, <strong>Evergreen Notes</strong> stands as a sanctuary for deep thinking. We believe that the most valuable insights aren't the ones that trend for an hour, but the ones that reshape your perspective for a lifetime.
            </p>
            <p>
              Founded in 2023, we are a collective of writers, engineers, and artists dedicated to the craft of long-form storytelling. We prioritize substance over clicks and clarity over hype.
            </p>
            
            <div className="pt-4">
              <h3 className="text-xl font-bold text-light-50 mb-2">Our Values</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
                  <span>Depth over breadth</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
                  <span>Timeless relevance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
                  <span>Respect for attention</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
                  <span>Intellectual honesty</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;