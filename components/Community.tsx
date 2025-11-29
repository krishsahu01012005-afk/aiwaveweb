import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Community: React.FC = () => {
  const joinCommunityUrl = "https://wa.me/919926064279?text=Hi%2C%20I'd%20like%20to%20join%20the%20AIWave%20community!";

  return (
    <section className="py-32 relative overflow-hidden bg-white dark:bg-transparent transition-colors duration-300">
      
      {/* Background Orbit Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-zinc-200 dark:border-zinc-800 rounded-full opacity-40 dark:opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] border border-zinc-200 dark:border-zinc-800 rounded-full opacity-30 dark:opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center">
        
        <div className="relative w-full max-w-3xl aspect-[16/9] md:aspect-[21/9] flex items-center justify-center">
            
            {/* Center Message Bubble (Green Gradient) */}
            <div className="relative bg-gradient-to-br from-emerald-600/90 to-emerald-800/90 dark:from-emerald-800/80 dark:to-emerald-900/80 backdrop-blur-xl border border-emerald-500/30 p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-emerald-900/20 text-center max-w-xl z-20 transform hover:scale-105 transition-transform duration-500">
               {/* Decorative stickers */}
               <img src="https://cdn-icons-png.flaticon.com/512/742/742751.png" className="absolute -top-6 -right-6 w-12 h-12 md:w-16 md:h-16 animate-bounce" alt="Cake" />
               <img src="https://cdn-icons-png.flaticon.com/512/9373/9373887.png" className="absolute -bottom-4 -left-8 w-10 h-10 animate-pulse" alt="Calendar" />

               <p className="text-white text-sm md:text-lg leading-relaxed font-medium">
                 "I'm passionate about sharing not just the software, but the journey. 
                 I get to connect with you, share the wins and challenges, and grow a community 
                 that's as much about people as it is about tech."
               </p>
               <p className="text-emerald-100 dark:text-emerald-400 mt-4 text-sm font-bold">Every subscription is an invitation to be part of that story 😉</p>
            </div>

            {/* Orbiting Avatars */}
            <div className="absolute top-0 left-10 animate-float" style={{ animationDelay: '0s' }}>
               <div className="w-16 h-16 rounded-full border-4 border-white dark:border-zinc-950 overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" alt="User" />
               </div>
            </div>

            <div className="absolute bottom-10 right-20 animate-float" style={{ animationDelay: '2s' }}>
               <div className="w-20 h-20 rounded-full border-4 border-white dark:border-zinc-950 overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="User" />
               </div>
            </div>

            <div className="absolute top-10 right-0 animate-float" style={{ animationDelay: '1.5s' }}>
               <div className="w-14 h-14 rounded-full border-4 border-white dark:border-zinc-950 overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150" alt="User" />
               </div>
            </div>

             <div className="absolute bottom-0 left-20 animate-float" style={{ animationDelay: '3s' }}>
               <div className="w-16 h-16 rounded-full border-4 border-white dark:border-zinc-950 overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=150" alt="User" />
               </div>
            </div>

            {/* Party Popper Sticker */}
            <img src="https://cdn-icons-png.flaticon.com/512/1628/1628522.png" className="absolute bottom-4 right-1/4 w-16 h-16 rotate-12 z-30" alt="Party" />
        </div>

        <div className="mt-16 flex flex-col items-center gap-6">
           <a 
             href={joinCommunityUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="group relative bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold text-lg border border-transparent dark:border-zinc-200 hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_40px_-10px_rgba(0,0,0,0.2)]"
           >
             Join Community
             <div className="bg-white dark:bg-black rounded-full p-0.5">
               <ArrowRight className="w-4 h-4 text-black dark:text-white" />
             </div>
           </a>

           <div className="flex gap-8 text-sm text-zinc-500 dark:text-zinc-500 font-medium">
             <span className="flex items-center gap-2 cursor-pointer hover:text-black dark:hover:text-white transition-colors"><span className="text-xl">🎥</span> Behind-the-scenes</span>
             <span className="flex items-center gap-2 cursor-pointer hover:text-black dark:hover:text-white transition-colors"><span className="text-xl">🍃</span> How it all started</span>
           </div>
        </div>

      </div>
    </section>
  );
};