import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Assistant } from './components/Assistant';
import { Footer } from './components/Footer';
import { PlansShowcase } from './components/PlansShowcase';
import { Community } from './components/Community';
import { Testimonials } from './components/Testimonials';
import { Catalog } from './components/Catalog';
import { ProductList } from './components/ProductList';
import { PRODUCTS } from './constants';
import { ArrowRight, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  // Default to dark mode but allow toggling
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredProducts = PRODUCTS.filter(p => p.popular).slice(0, 4);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen flex flex-col relative overflow-x-hidden font-sans text-zinc-900 dark:text-zinc-100 transition-colors duration-300 bg-white dark:bg-[#020204]">
        
        {/* FIXED BACKGROUND LAYER */}
        <div className="fixed inset-0 -z-10 transition-colors duration-500 bg-light-mesh dark:bg-dark-mesh" />

        <Header
          isScrolled={isScrolled}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onNavigate={scrollToSection}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
        />

        <main className="flex-grow">
          <Hero onCtaClick={() => scrollToSection('pricing')} />

          {/* Testimonials / Client Satisfaction (Moved Up) */}
          <Testimonials />

          {/* NEW: Fanned Cards (Image 1) */}
          <PlansShowcase />

          {/* Featured Software Section */}
          <section id="features" className="py-24 relative bg-white/40 dark:bg-transparent backdrop-blur-sm border-y border-transparent dark:border-white/5">
             <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                  <div className="max-w-3xl">
                     <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                        <span className="text-violet-600 dark:text-violet-400 font-bold tracking-widest text-xs uppercase">Trending Now</span>
                     </div>
                     <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight leading-tight">
                       Unleash your potential.
                     </h2>
                  </div>
                  <button 
                    onClick={() => scrollToSection('pricing')}
                    className="group hidden md:flex items-center gap-2 font-semibold text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    View Full Catalog
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                
                <ProductList products={featuredProducts} onAddToCart={() => {}} />

                <div className="mt-12 text-center md:hidden">
                  <button 
                      onClick={() => scrollToSection('pricing')}
                      className="group inline-flex items-center gap-2 font-semibold text-violet-600 dark:text-violet-400"
                    >
                      View Full Catalog
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
             </div>
          </section>

          {/* NEW: Community / Behind Scenes (Image 2) */}
          <div id="about">
            <Community />
          </div>
          
          {/* Full Software Catalog */}
          <Catalog products={PRODUCTS} />

        </main>

        <Footer />
        
        {/* Redesigned AI Search Bar (Image 3) */}
        <Assistant 
          onProductRecommended={(productName) => scrollToSection('pricing')}
        />
      </div>
    </div>
  );
};

export default App;