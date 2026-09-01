import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const MobileStickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after user scrolls slightly past hero title
      setIsVisible(window.scrollY > 120);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 p-3.5 pb-safe bg-gradient-to-t from-[#05060D] via-[#05060D]/95 to-transparent md:hidden pointer-events-none transition-all duration-300">
      <div className="max-w-md mx-auto pointer-events-auto">
        <a
          href={BRAND.telegram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between py-3.5 px-5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button border border-cyan-400/40 active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
              <Send className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="tracking-wide">Написати в Telegram</span>
          </div>

          <div className="flex items-center gap-1.5 text-cyan-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Онлайн</span>
            <span className="text-base">→</span>
          </div>
        </a>
      </div>
    </div>
  );
};
