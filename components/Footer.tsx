import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 border-t border-navy-800 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="col-span-1 md:col-span-1">
          <a href="#" className="text-2xl font-serif font-bold text-light-50 tracking-wider flex items-center gap-2 mb-4">
            <span className="w-3 h-3 bg-accent-400 rounded-full"></span>
            Evergreen
          </a>
          <p className="text-light-300 text-sm leading-relaxed">
            Dedicated to the preservation of thoughtful ideas in a fast-paced digital world.
          </p>
        </div>

        <div>
          <h4 className="text-light-50 font-bold mb-4">Navigation</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-light-300 hover:text-accent-400 text-sm transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-light-50 font-bold mb-4">Social</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">Twitter / X</a></li>
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">LinkedIn</a></li>
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">Instagram</a></li>
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">GitHub</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-light-50 font-bold mb-4">Legal</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">Terms of Service</a></li>
            <li><a href="#" className="text-light-300 hover:text-accent-400 text-sm transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-navy-800 text-center text-light-300 text-sm">
        &copy; {new Date().getFullYear()} Evergreen Notes. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;