import React, { useState, useEffect } from 'react';
import { Send, Menu, X } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { scrollToSection } from '../../utils/helpers';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu, isMobileMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Головна', target: 'hero' },
    { label: 'Послуги', target: 'services' },
    { label: 'Про нас', target: 'about' },
    { label: 'Контакти', target: 'contacts' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#05060D]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50 py-3.5' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg p-1"
          aria-label="Song4U Головна"
        >
          {/* Logo Mark */}
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-neon-purple transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#05060D] rounded-[10px] flex items-center justify-center">
              <span className="text-xl select-none">🎵</span>
            </div>
          </div>
          
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Song<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">4U</span>
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Studio
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-studio-gray-muted font-medium">
              Креативна студія
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className="px-4 py-1.5 text-sm font-medium text-studio-gray-text hover:text-white hover:bg-white/[0.08] rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right: Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:shadow-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            <span>Написати в Telegram</span>
            <span className="text-cyan-200">→</span>
          </a>
        </div>

        {/* Mobile: Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 active:scale-95 transition-transform"
            aria-label="Telegram"
          >
            <Send className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenMobileMenu}
            className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500 active:scale-95 transition-all"
            aria-label={isMobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>
    </header>
  );
};
