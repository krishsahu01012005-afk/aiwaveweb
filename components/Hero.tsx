import React from 'react';
import { Globe, Zap } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      
      {/* Ambient Lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-violet-500/20 dark:bg-violet-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] bg-pink-500/20 dark:bg-pink-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Text Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-500 dark:bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600 dark:bg-violet-500"></span>
            </span>
            <span className="text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-widest">
              AI-Powered Future
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6 leading-[1.1] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            The Premium AI <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-600 dark:from-violet-400 dark:to-pink-400">
               Software Marketplace
            </span>
          </h1>

          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            AIWave helps you connect, manage, and optimize your AI tools effortlessly. Unlock powerful insights and automate complex processes with ease.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button 
              onClick={onCtaClick}
              className="bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Get Started
            </button>
            <a 
               href="#about"
               className="text-zinc-900 dark:text-white px-8 py-4 rounded-full font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-all border border-zinc-200 dark:border-white/20"
            >
              Book a Demo
            </a>
          </div>
        </div>

        {/* Trusted Companies */}
        <div className="mt-20 text-center">
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-8">Trusted by 2,000+ Modern Companies</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-40 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-500 hover:opacity-100 text-black dark:text-white">
             <span className="text-xl font-bold font-sans flex items-center gap-2">
               <span className="w-6 h-6 bg-black dark:bg-white rounded-full"></span> OpenAI
             </span>
             <span className="text-xl font-bold font-sans flex items-center gap-2">
                <Globe className="w-5 h-5" /> Midjourney
             </span>
             <span className="text-xl font-bold font-sans flex items-center gap-2">
                <Zap className="w-5 h-5 fill-current" /> Jasper
             </span>
             <span className="text-xl font-bold font-sans tracking-tighter flex items-center gap-2">
                Stability<span className="text-violet-500 dark:text-violet-400">.ai</span>
             </span>
             <span className="text-xl font-bold font-sans flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black dark:border-white rotate-45"></div> Notion
             </span>
          </div>
        </div>

      </div>
    </div>
  );
};