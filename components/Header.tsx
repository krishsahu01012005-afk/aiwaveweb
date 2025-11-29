import React from 'react';
import { Search, Command, X, Menu, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onNavigate: (id: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  isScrolled, 
  searchQuery,
  setSearchQuery,
  onNavigate,
  isDarkMode,
  toggleTheme
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { label: 'Features', id: 'features' },
    { label: 'About', id: 'about' },
    { label: 'Testimonial', id: 'testimonial' },
    { label: 'Pricing', id: 'pricing' },
  ];

  return (
    <>
      <header 
        className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 px-4`}
      >
        <div className={`
          max-w-4xl mx-auto rounded-full 
          glass-panel
          transition-all duration-300
        `}>
          <div className="h-14 px-2 sm:px-4 flex items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group pl-2 md:pl-4" onClick={() => window.scrollTo(0,0)}>
              <div className="bg-zinc-900 dark:bg-white group-hover:bg-violet-500 transition-colors p-1.5 rounded-lg">
                <Command className="w-4 h-4 text-white dark:text-black" />
              </div>
              <span className="font-bold text-lg tracking-tight text-zinc-900 dark:text-white">
                AIWave
              </span>
            </div>

            {/* Desktop Nav Links - Centered Pill */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button 
                  key={link.label}
                  onClick={() => onNavigate(link.id)}
                  className="px-4 py-2 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 pr-1">
               {/* Theme Toggle */}
              <button 
                onClick={toggleTheme}
                className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Search Icon Trigger (Mobile/Desktop) */}
              <button 
                onClick={() => onNavigate('pricing')}
                className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                 <Search className="w-4 h-4" />
              </button>

              <a 
                href="https://wa.me/919926064279" 
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex bg-zinc-900 dark:bg-white text-white dark:text-black px-5 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all active:scale-95"
              >
                Contact
              </a>
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-zinc-800 dark:text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-20 left-4 right-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-zinc-200 dark:border-white/10 md:hidden animate-fade-in-up">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link.label}
                  onClick={() => {
                    onNavigate(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white text-left py-2 border-b border-zinc-100 dark:border-white/5 last:border-0"
                >
                  {link.label}
                </button>
              ))}
               <a 
                href="https://wa.me/919926064279" 
                className="mt-2 bg-zinc-900 dark:bg-white text-white dark:text-black w-full py-3 rounded-xl text-center font-bold"
              >
                Contact Sales
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};