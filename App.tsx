import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedPosts from './components/FeaturedPosts';
import TrendingCarousel from './components/TrendingCarousel';
import Categories from './components/Categories';
import About from './components/About';
import Subscribe from './components/Subscribe';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-light-200 font-sans selection:bg-accent-400 selection:text-navy-900">
      <Navbar />
      <main>
        <Hero />
        <FeaturedPosts />
        <TrendingCarousel />
        <Categories />
        <About />
        <Subscribe />
      </main>
      <Footer />
    </div>
  );
}

export default App;