import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Mic, Lightbulb, X } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AssistantProps {
  onProductRecommended?: (productName: string) => void;
}

export const Assistant: React.FC<AssistantProps> = ({ onProductRecommended }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Ready to explore? Ask me anything about our software." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    if (!isOpen) {
      setIsOpen(true);
    }

    const userMsg = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMsg);
    
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <>
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-[90vw] md:max-w-xl transition-all duration-500 ${isOpen ? 'translate-y-[-20px]' : ''}`}>
        
        {/* Chat Messages Area (appears when open) */}
        {isOpen && (
          <div className="mb-4 bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-zinc-200 dark:border-white/10 rounded-3xl p-6 shadow-2xl max-h-[50vh] overflow-y-auto animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Nexus AI</span>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-zinc-500 hover:text-zinc-900 dark:hover:text-white" /></button>
            </div>
            
            <div className="space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] text-sm p-3 rounded-2xl ${
                    msg.role === 'user' ? 'bg-violet-600 text-white' : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-300 border border-transparent dark:border-zinc-800'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                   <div className="bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 text-xs px-3 py-2 rounded-xl flex items-center gap-2 border border-transparent dark:border-zinc-800">
                     <Sparkles className="w-3 h-3 animate-spin" /> Thinking...
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="relative group">
          {/* Reference Glow Effect: Orange on left, Blue on right */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-orange-500/50 via-violet-500/50 to-blue-500/50 rounded-full blur-sm opacity-60 group-hover:opacity-100 transition duration-500 dark:opacity-80"></div>
          
          <form onSubmit={handleSubmit} className="relative bg-white dark:bg-[#0A0A0C] border border-zinc-200 dark:border-white/10 rounded-full flex items-center p-2 pl-6 shadow-2xl">
            
            <span className="text-zinc-400 dark:text-zinc-600 mr-2">|</span>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent text-zinc-900 dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none text-sm md:text-base h-10"
              onFocus={() => setIsOpen(true)}
            />

            {/* Badges - Styled to match Reference */}
            <div className="hidden md:flex items-center gap-2 mr-2">
               {/* DeepThink Badge */}
               <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-[#151518] border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs hover:text-black dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                  <Lightbulb size={12} className="text-zinc-400 dark:text-zinc-500" />
                  <span>DeepThink</span>
               </button>
               {/* Voice Badge */}
               <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-[#151518] border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs hover:text-black dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                  <Mic size={12} className="text-zinc-400 dark:text-zinc-500" />
                  <span>Voice</span>
               </button>
            </div>

            {/* Send Button */}
            <button 
              type="submit"
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white flex items-center justify-center transition-transform active:scale-95 shadow-lg shadow-violet-900/20"
            >
              <Send size={16} fill="currentColor" className="-ml-0.5" />
            </button>
          </form>
        </div>

      </div>
    </>
  );
};