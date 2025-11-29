import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Product, Category } from '../types';
import { ProductList } from './ProductList';
import { CATEGORIES } from '../constants';

interface CatalogProps {
  products: Product[];
}

export const Catalog: React.FC<CatalogProps> = ({ products }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="pricing" className="bg-white dark:bg-transparent py-32 border-t border-zinc-100 dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
           <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">Full Software Catalog</h2>
           <p className="text-zinc-500 dark:text-zinc-400 text-lg">
             Explore our extensive library of premium tools. Transparent pricing, instant access.
           </p>
        </div>

        {/* Toolbar */}
        <div className="bg-zinc-100 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-white/10 rounded-full shadow-sm p-2 mb-12 flex flex-col md:flex-row gap-2 items-center max-w-4xl mx-auto">
          
          {/* Categories */}
          <div className="flex overflow-x-auto pb-2 md:pb-0 gap-1 w-full md:w-auto no-scrollbar px-2">
            <button
                onClick={() => setActiveCategory('All')}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === 'All'
                    ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-md'
                    : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white'
                }`}
              >
                All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-md'
                    : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden md:block w-px h-8 bg-zinc-300 dark:bg-zinc-800"></div>

          {/* Search */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search software..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-0 placeholder:text-zinc-500 dark:placeholder:text-zinc-600"
            />
          </div>
        </div>

        {/* Results */}
        <ProductList products={filteredProducts} onAddToCart={() => {}} />
      </div>
    </div>
  );
};