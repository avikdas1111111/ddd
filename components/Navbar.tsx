import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 bg-navy-900/90 backdrop-blur-md shadow-lg' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-serif font-bold text-light-50 tracking-wider flex items-center gap-2 group">
          <span className="w-3 h-3 bg-accent-400 rounded-full group-hover:scale-125 transition-transform duration-300"></span>
          Evergreen Notes
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-light-200 hover:text-accent-400 text-sm font-medium transition-colors duration-200"
            >
              <span className="text-accent-400 mr-1">.</span>{link.label}
            </a>
          ))}
          <a
            href="#subscribe"
            className="px-4 py-2 text-sm text-accent-400 border border-accent-400 rounded hover:bg-accent-400/10 transition-all duration-300"
          >
            Subscribe
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-accent-400 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-navy-800 overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-light-200 hover:text-accent-400 block text-base"
            >
              {link.label}
            </a>
          ))}
           <a
            href="#subscribe"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-accent-400 font-medium block"
          >
            Subscribe
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;