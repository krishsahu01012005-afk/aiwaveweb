import React from 'react';
import { Play, CheckCircle2 } from 'lucide-react';

export const VideoSection: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-white">
         <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-violet-100/50 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-100/50 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
         
         <div className="text-center mb-20">
           <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Our Mission</span>
           <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
             Smart Automation for <br/>
             <span className="text-violet-600">Modern Agencies</span>
           </h2>
           <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
             Empowering you with AI-driven workflows designed to simplify operations, enhance productivity, and drive real business growth.
           </p>
         </div>

         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            
            {/* Left Content - Visual */}
            <div className="flex-1 w-full relative group">
               <div className="absolute -inset-4 bg-gradient-to-r from-violet-200 to-pink-200 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
               <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl shadow-violet-900/10 border border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070" 
                    alt="Dashboard" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-violet-900/20 flex items-center justify-center group-hover:bg-violet-900/10 transition-colors">
                     <button className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                     </button>
                  </div>
               </div>
            </div>

            {/* Right Content - Features */}
            <div className="flex-1 space-y-8">
               {[
                 { title: "Adaptive Learning", desc: "AI that evolves with your data, continuously improving performance and adapting to new patterns." },
                 { title: "Smart Automation", desc: "Reduce manual tasks by 80% with our intelligent workflow engine." },
                 { title: "Seamless Integration", desc: "Connects with over 500+ tools you already use like Slack, Notion, and Drive." }
               ].map((feature, i) => (
                 <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/60 hover:shadow-lg transition-all border border-transparent hover:border-white/60">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
                        <CheckCircle2 size={20} />
                      </div>
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-zinc-900 mb-2">{feature.title}</h4>
                       <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
                    </div>
                 </div>
               ))}
               
               <button className="mt-8 bg-zinc-900 text-white px-8 py-3 rounded-full font-medium hover:bg-zinc-800 transition-all ml-4 shadow-lg shadow-zinc-900/20">
                 Learn more about us
               </button>
            </div>

         </div>
      </div>
    </section>
  );
};