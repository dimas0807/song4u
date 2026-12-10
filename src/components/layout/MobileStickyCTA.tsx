import React, { useEffect, useState } from 'react';
import { Heart, Send } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

interface MobileStickyCTAProps {
  onQuickDonate: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({
  onQuickDonate,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 240);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 px-3 pt-3 bg-gradient-to-t from-[#05060D] via-[#05060D]/95 to-transparent md:hidden pointer-events-none"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={onQuickDonate}
          className="touch-manipulation flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 to-pink-600 border border-pink-400/35 shadow-neon-purple active:scale-[0.98] transition-all"
        >
          <Heart className="w-4 h-4 fill-current" />
          <span>Донат</span>
        </button>

        <a
          href={BRAND.telegram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-manipulation flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/35 shadow-glow-button active:scale-[0.98] transition-all"
        >
          <Send className="w-4 h-4" />
          <span>Telegram</span>
        </a>
      </div>
    </div>
  );
};
