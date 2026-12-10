import React, { useEffect, useState } from 'react';
import { Heart, Send } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { scrollToSection } from '../../utils/helpers';

interface TopBarProps {
  onQuickDonate: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onQuickDonate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Донат', target: 'donate' },
    { label: 'Замовити', target: 'orders' },
    { label: 'Проєкти', target: 'portfolio' },
    { label: 'Напрямки', target: 'services' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#05060D]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50 py-2.5'
          : 'bg-[#05060D]/60 backdrop-blur-md border-b border-white/[0.04] py-3'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-xl"
          aria-label="Song4U на початок"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-neon-purple">
            <div className="w-full h-full bg-[#05060D] rounded-[10px] overflow-hidden flex items-center justify-center">
              <img
                src="/images/song4u_avatar.jpg"
                alt="Song4U"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="leading-tight">
            <span className="font-display font-extrabold text-lg tracking-tight text-white block">
              Song
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                4U
              </span>
            </span>
            <span className="text-[11px] text-studio-gray-muted block">
              {BRAND.tiktok.username}
            </span>
          </div>
        </a>

        {/* Compact Desktop Nav */}
        <nav
          aria-label="Розділи сторінки"
          className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]"
        >
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className="px-3.5 py-1.5 text-xs font-semibold text-studio-gray-text hover:text-white hover:bg-white/[0.08] rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Immediate Top Actions: Donate + Telegram */}
        <div className="flex items-center gap-2">
          <button
            onClick={onQuickDonate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 border border-pink-400/30 shadow-neon-purple active:scale-[0.97] transition-all focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Донат</span>
          </button>

          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/30 shadow-glow-button hover:brightness-110 active:scale-[0.97] transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Написати в Telegram"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Telegram</span>
          </a>
        </div>
      </div>
    </header>
  );
};
