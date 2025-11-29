import React from 'react';
import { Command, Twitter, Linkedin, Github, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-950/40 backdrop-blur-xl text-zinc-600 dark:text-zinc-400 py-16 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-black dark:bg-white p-1.5 rounded-lg">
                <Command className="w-5 h-5 text-white dark:text-black" />
              </div>
              <span className="font-bold text-xl text-zinc-900 dark:text-white tracking-tight">
                AIWave
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-500 mb-6">
              The premier marketplace for professional software tools. We help teams build, design, and collaborate better.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-6">Categories</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Development</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Design</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Cloud Storage</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Communication</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Productivity</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Partners</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-900 dark:text-white font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-200 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} AIWave Software Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">Privacy</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">Terms</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};