import React, { useState } from 'react';

const Subscribe: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setStatus('error');
      setMsg('Please enter a valid email address.');
      return;
    }

    // Simulate API call
    setStatus('success');
    setMsg('Welcome to the inner circle! Check your inbox.');
    setEmail('');
    
    setTimeout(() => {
      setStatus('idle');
      setMsg('');
    }, 3000);
  };

  return (
    <section id="subscribe" className="py-24 px-6 bg-navy-800 border-t border-navy-700">
      <div className="max-w-4xl mx-auto text-center bg-navy-900 p-10 md:p-16 rounded-2xl border border-navy-700 relative overflow-hidden">
        
        {/* Decoration */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-accent-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-accent-400/10 rounded-full blur-3xl"></div>

        <h2 className="text-3xl md:text-4xl font-serif font-bold text-light-50 mb-6 relative z-10">
          Join 10,000+ Curious Minds
        </h2>
        <p className="text-light-200 mb-10 max-w-xl mx-auto relative z-10">
          Get our weekly digest of timeless ideas delivered straight to your inbox. No spam, just value.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto relative z-10">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-grow px-6 py-3 rounded bg-navy-800 border border-navy-600 text-light-100 focus:outline-none focus:border-accent-400 focus:ring-1 focus:ring-accent-400 transition-all"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-accent-400 text-navy-900 font-bold rounded hover:bg-accent-500 transition-colors duration-200 whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>

        {status !== 'idle' && (
          <p className={`mt-4 text-sm font-medium ${status === 'success' ? 'text-accent-400' : 'text-red-400'}`}>
            {msg}
          </p>
        )}
      </div>
    </section>
  );
};

export default Subscribe;