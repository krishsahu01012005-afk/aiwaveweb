import React from 'react';
import { ArrowRight } from 'lucide-react';

export const PlansShowcase: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-white dark:bg-transparent transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            Choose your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-600 dark:from-violet-400 dark:to-pink-400">Perfect Plan</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            We operate at the intersection of technology, finance, and wellness.
            Find the stack that fits your agency.
          </p>
          
          <div className="mt-8">
             <button className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-black/40 backdrop-blur-md text-sm text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors">
               Find your perfect choice <ArrowRight size={14} />
             </button>
          </div>
        </div>

        {/* Fanned Cards Effect */}
        <div className="relative h-[400px] md:h-[500px] flex justify-center items-center perspective-1000">
            
            {/* Card 1: Left */}
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 dark:border-white/5 transform -rotate-12 -translate-x-24 md:-translate-x-40 hover:-translate-y-4 transition-transform duration-500 z-10 group bg-zinc-900 dark:bg-black">
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000" 
                  alt="Plan 1"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 flex flex-col justify-end">
                   <span className="text-white font-bold text-lg">Starter Kit</span>
                   <span className="text-zinc-400 text-xs">Essential tools for freelancers</span>
                </div>
            </div>

            {/* Card 2: Right */}
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 dark:border-white/5 transform rotate-12 translate-x-24 md:translate-x-40 hover:-translate-y-4 transition-transform duration-500 z-10 group bg-zinc-900 dark:bg-black">
                <img 
                  src="https://images.unsplash.com/photo-1620641788421-7f1c33b7436e?auto=format&fit=crop&q=80&w=1000" 
                  alt="Plan 3"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 flex flex-col justify-end">
                   <span className="text-white font-bold text-lg">Enterprise</span>
                   <span className="text-zinc-400 text-xs">Full scale automation</span>
                </div>
            </div>

            {/* Card 3: Center (Top) */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-violet-500/20 dark:shadow-violet-900/10 border border-white/40 dark:border-white/10 transform hover:scale-105 transition-transform duration-500 z-20 bg-white dark:bg-zinc-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=1000" 
                  alt="Plan 2"
                  className="w-full h-full object-cover opacity-90 dark:opacity-70"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                   <span className="bg-violet-600 text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit mb-2">MOST POPULAR</span>
                   <span className="text-white font-bold text-2xl">Agency Pro</span>
                   <span className="text-zinc-200 text-sm mb-4">The complete stack for growing teams</span>
                   <button className="w-full bg-white text-black py-3 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors shadow-lg">
                     Get Started
                   </button>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};