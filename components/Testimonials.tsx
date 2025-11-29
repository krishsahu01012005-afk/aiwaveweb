import React, { useState, useEffect, useRef } from 'react';
import { Star, TrendingUp, Users, Zap, BarChart3, LucideIcon, Globe, CheckCircle } from 'lucide-react';

// Animated Counter Component
const AnimatedStat: React.FC<{ label: string; value: string; icon: LucideIcon; isLast: boolean }> = ({ label, value, icon: Icon, isLast }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Parse the numeric part and non-numeric parts (Prefix, Number, Suffix)
  // e.g. "120+" -> prefix: "", number: 120, suffix: "+"
  // e.g. "+22k" -> prefix: "+", number: 22, suffix: "k"
  const match = value.match(/([^\d]*)(\d+)([^\d]*)/);
  const prefix = match ? match[1] : '';
  const targetNumber = match ? parseInt(match[2], 10) : 0;
  const suffix = match ? match[3] : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp: number | null = null;
          const duration = 2000; // 2 seconds animation

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quart function for smooth counting
            const ease = 1 - Math.pow(1 - progress, 4);
            
            setDisplayValue(Math.floor(ease * targetNumber));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setDisplayValue(targetNumber);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [targetNumber, hasAnimated]);

  return (
    <div 
      ref={elementRef}
      className={`flex flex-col items-center justify-center text-center relative group p-4 ${
        !isLast ? 'lg:after:content-[""] lg:after:absolute lg:after:right-0 lg:after:top-1/4 lg:after:h-1/2 lg:after:w-px lg:after:bg-zinc-200 dark:lg:after:bg-white/10' : ''
    }`}>
         <div className="mb-4 p-3 bg-zinc-100 dark:bg-white/5 rounded-2xl text-violet-600 dark:text-violet-400 group-hover:scale-110 transition-transform duration-300">
            <Icon size={24} />
         </div>
         <span className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-white/60 tabular-nums mb-2">
           {match ? `${prefix}${displayValue}${suffix}` : value}
         </span>
         <span className="text-zinc-500 dark:text-zinc-500 text-[10px] md:text-xs font-bold uppercase tracking-widest group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
           {label}
         </span>
    </div>
  );
};

export const Testimonials: React.FC = () => {
  const stats = [
    { label: "Active Clients / Mo", value: "120+", icon: Users },
    { label: "Community Members", value: "600+", icon: Globe },
    { label: "Tools Delivered", value: "1500+", icon: CheckCircle },
    { label: "Customer Satisfaction", value: "92%", icon: Star },
  ];

  const reviews = [
    {
      id: 1,
      name: "Sarah Jenning",
      role: "Creative Director",
      company: "Studio Alpha",
      content: "AIWave didn't just sell us software; they completely revitalized our workflow. The transition was seamless.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: 2,
      name: "David Chen",
      role: "CTO",
      company: "TechFlow Inc.",
      content: "We needed robust AI development tools without the enterprise headache. AIWave delivered instant licensing.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Ops Manager",
      company: "Swift Logistics",
      content: "The interface, the service, the speed—everything is world-class. Finding the right tools used to be a chore.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div id="testimonial" className="py-24 relative overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-500/10 dark:bg-violet-900/10 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 dark:bg-pink-900/10 rounded-full blur-[100px] -z-10"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Stats Section (Triggered on Scroll) */}
        <div className="mb-32">
           <div className="bg-white/50 dark:bg-white/[0.02] backdrop-blur-xl border border-zinc-200 dark:border-white/5 rounded-[2rem] p-8 md:p-12 shadow-2xl">
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
                {stats.map((stat, i) => (
                    <AnimatedStat 
                      key={i} 
                      label={stat.label} 
                      value={stat.value} 
                      icon={stat.icon} 
                      isLast={i === stats.length - 1} 
                    />
                ))}
             </div>
           </div>
        </div>

        {/* Reviews Section */}
        <div className="text-center mb-16">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md mb-6">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">Trusted by 2,000+ teams</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
             Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-600 dark:from-violet-400 dark:to-pink-400">Innovators</span>
           </h2>
           <p className="text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto text-lg">
             Don't just take our word for it. See how modern agencies are scaling with AIWave.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="group relative">
                {/* Hover Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-violet-600/20 to-pink-600/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative h-full bg-white dark:bg-[#0A0A0C]/80 backdrop-blur-xl p-8 rounded-[1.8rem] border border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col">
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  
                  <p className="text-lg font-medium text-zinc-700 dark:text-zinc-200 mb-8 leading-relaxed flex-grow">
                    "{review.content}"
                  </p>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-zinc-100 dark:border-white/5">
                    <div className="relative">
                        <div className="absolute inset-0 bg-violet-500 rounded-full blur opacity-20"></div>
                        <img 
                            src={review.image} 
                            alt={review.name}
                            className="relative w-12 h-12 rounded-full object-cover border-2 border-white dark:border-white/10" 
                        />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-white text-sm">{review.name}</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{review.role}, {review.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};