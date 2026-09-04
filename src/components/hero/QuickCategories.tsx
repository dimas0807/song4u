import React from 'react';
import { Headphones, Camera, Video, Scissors, Code, Smartphone, Bot } from 'lucide-react';
import type { ServiceId } from '../../types';
import { scrollToSection } from '../../utils/helpers';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface QuickCategoriesProps {
  onSelectService: (id: ServiceId) => void;
}

export const QuickCategories: React.FC<QuickCategoriesProps> = ({ onSelectService }) => {
  const allCategories = [
    ...(MUSIC_ORDER_MODULE_ENABLED
      ? [
          {
            id: 'music',
            label: 'Музика',
            icon: Headphones,
            emoji: '🎧',
            glowColor: 'hover:border-purple-500/60 hover:shadow-neon-purple text-purple-300',
          },
        ]
      : []),
    { id: 'photo', label: 'Фото', icon: Camera, emoji: '📸', glowColor: 'hover:border-cyan-500/60 hover:shadow-neon-cyan text-cyan-300' },
    { id: 'video', label: 'Відео', icon: Video, emoji: '🎬', glowColor: 'hover:border-pink-500/60 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] text-pink-300' },
    { id: 'montage', label: 'Монтаж', icon: Scissors, emoji: '✂️', glowColor: 'hover:border-emerald-500/60 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] text-emerald-300' },
    { id: 'websites', label: 'Розробка', icon: Code, emoji: '💻', glowColor: 'hover:border-indigo-500/60 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] text-indigo-300' },
    { id: 'apps', label: 'Застосунки', icon: Smartphone, emoji: '📱', glowColor: 'hover:border-sky-500/60 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] text-sky-300' },
    { id: 'ai', label: 'AI', icon: Bot, emoji: '🤖', glowColor: 'hover:border-fuchsia-500/60 hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] text-fuchsia-300' },
  ];

  const handleClick = (id: string) => {
    onSelectService(id as ServiceId);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs uppercase tracking-widest text-studio-gray-muted font-bold flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          Швидкі напрямки
        </span>
        <button
          onClick={() => scrollToSection('services')}
          className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
        >
          Всі послуги ↓
        </button>
      </div>

      {/* Horizontal Scroll on mobile / Flex wrap on desktop */}
      <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 sm:pb-0 scrollbar-none no-scrollbar snap-x">
        {allCategories.map((cat) => {
          return (
            <button
              key={cat.id}
              onClick={() => handleClick(cat.id)}
              className={`snap-start flex-shrink-0 group flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl bg-[#0C0F22]/90 border border-white/10 ${cat.glowColor} backdrop-blur-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500`}
            >
              <span className="text-lg leading-none select-none">{cat.emoji}</span>
              <span className="font-semibold text-sm text-white group-hover:text-white transition-colors whitespace-nowrap">
                {cat.label}
              </span>
              <span className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-studio-gray-muted">
                →
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
