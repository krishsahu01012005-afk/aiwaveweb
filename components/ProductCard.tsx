import React from 'react';
import { Product } from '../types';
import { Star, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const whatsappNumber = "919926064279";
  const whatsappMessage = `Hi, I'm interested in purchasing ${product.name}. Please tell me more about pricing and availability.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="group relative">
      {/* Background Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-b from-violet-600 to-pink-600 rounded-[24px] blur opacity-0 group-hover:opacity-60 transition duration-500 will-change-transform"></div>
      
      {/* Main Glass Card */}
      <div className="relative h-full flex flex-col bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-[22px] p-6 shadow-xl shadow-black/5 dark:shadow-none transition-all duration-300 hover:-translate-y-1">
        
        {/* Top Highlight Gradient */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 dark:via-white/20 to-transparent opacity-50"></div>

        {/* Content */}
        <div className="flex justify-between items-start mb-5">
          <div className="w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-white/10 flex items-center justify-center p-2.5">
            <img 
              src={`https://logo.clearbit.com/${product.domain}`}
              alt={`${product.name} Logo`}
              className="w-full h-full object-contain filter"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64?text=APP';
              }}
            />
          </div>
          
          {product.popular && (
            <span className="px-3 py-1 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
              Best Value
            </span>
          )}
        </div>

        <div className="mb-4">
           <p className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mb-1.5">{product.category}</p>
           <h3 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">{product.name}</h3>
        </div>

        <div className="flex items-center gap-1 mb-6">
           {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'fill-zinc-300 dark:fill-zinc-700 text-zinc-300 dark:text-zinc-700'}`} />
           ))}
           <span className="text-xs text-zinc-500 ml-2 font-medium">({product.rating.toFixed(1)})</span>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3 mb-8 flex-grow">
          {product.description}
        </p>

        <a 
          href={whatsappUrl} 
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 rounded-xl bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-black font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 group/btn"
        >
          Get Started
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
        </a>

      </div>
    </div>
  );
};