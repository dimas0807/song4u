import React from 'react';
import { Send, X, Home, Sparkles, Info, Phone, Music, Camera, Video, Scissors, Code, Smartphone, Bot } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { scrollToSection } from '../../utils/helpers';
import type { ServiceId } from '../../types';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService?: (id: ServiceId) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onSelectService }) => {
  if (!isOpen) return null;

  const handleNavClick = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 150);
  };

  const handleServiceClick = (id: ServiceId) => {
    onClose();
    if (id === 'music' && !MUSIC_ORDER_MODULE_ENABLED) {
      setTimeout(() => {
        scrollToSection('services');
      }, 150);
      return;
    }
    if (onSelectService) {
      onSelectService(id);
    } else {
      setTimeout(() => {
        scrollToSection('services');
      }, 150);
    }
  };

  const navItems = [
    { label: 'Головна', target: 'hero', icon: Home },
    { label: 'Послуги', target: 'services', icon: Sparkles },
    { label: 'Про нас', target: 'about', icon: Info },
    { label: 'Контакти', target: 'contacts', icon: Phone },
  ];

  const allServiceCategories = [
    ...(MUSIC_ORDER_MODULE_ENABLED ? [{ id: 'music', label: 'Музика', icon: Music, color: 'text-purple-400' }] : []),
    { id: 'photo', label: 'Фото', icon: Camera, color: 'text-cyan-400' },
    { id: 'video', label: 'Відео', icon: Video, color: 'text-pink-400' },
    { id: 'montage', label: 'Монтаж', icon: Scissors, color: 'text-emerald-400' },
    { id: 'websites', label: 'Сайти', icon: Code, color: 'text-indigo-400' },
    { id: 'apps', label: 'Застосунки', icon: Smartphone, color: 'text-sky-400' },
    { id: 'ai', label: 'AI-контент', icon: Bot, color: 'text-fuchsia-400' },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#070914] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
        
        {/* Top Header inside Drawer */}
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎵</span>
              <div>
                <span className="font-display font-extrabold text-xl text-white">
                  Song<span className="text-cyan-400">4U</span>
                </span>
                <span className="block text-[10px] text-studio-gray-muted uppercase tracking-wider">
                  Креативна студія
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/[0.05] text-studio-gray-text hover:text-white border border-white/10 active:scale-95"
              aria-label="Закрити меню"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="mt-6 flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wider text-studio-gray-muted font-semibold px-3 mb-1">
              Навігація
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.target}
                  onClick={() => handleNavClick(item.target)}
                  className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-left text-base font-semibold text-studio-gray-light hover:text-white hover:bg-white/[0.06] active:bg-purple-600/20 transition-colors"
                >
                  <Icon className="w-5 h-5 text-purple-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Services Links */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <span className="text-xs uppercase tracking-wider text-studio-gray-muted font-semibold px-3 mb-2 block">
              Напрямки студії
            </span>
            <div className="grid grid-cols-2 gap-2">
              {allServiceCategories.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => handleServiceClick(s.id as ServiceId)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 text-xs font-medium text-studio-gray-light text-left transition-colors"
                  >
                    <Icon className={`w-3.5 h-3.5 ${s.color}`} />
                    <span className="truncate">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA Block */}
        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col gap-3">
          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button active:scale-[0.98] transition-transform"
          >
            <Send className="w-4 h-4" />
            <span>Написати в Telegram</span>
            <span>→</span>
          </a>

          {/* TikTok link */}
          <a
            href={BRAND.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-xs text-studio-gray-text hover:text-white bg-white/[0.04] border border-white/5 transition-colors"
          >
            <span>📱 TikTok:</span>
            <span className="text-cyan-300 font-semibold">{BRAND.tiktok.username}</span>
          </a>

          <p className="text-center text-[11px] text-studio-gray-muted mt-1">
            {BRAND.slogan}
          </p>
        </div>

      </div>
    </div>
  );
};
