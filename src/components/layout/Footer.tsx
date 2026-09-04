import React from 'react';
import { Send, Music, Camera, Video, Scissors, Code, Smartphone, Bot, ExternalLink, Sparkles } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { scrollToSection } from '../../utils/helpers';
import type { ServiceId } from '../../types';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface FooterProps {
  onSelectService?: (id: ServiceId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const currentYear = new Date().getFullYear();

  const servicesList = [
    ...(MUSIC_ORDER_MODULE_ENABLED ? [{ id: 'music', name: 'Музика на замовлення', icon: Music }] : []),
    { id: 'photo', name: 'Фото та обробка', icon: Camera },
    { id: 'video', name: 'Відео та ролики', icon: Video },
    { id: 'montage', name: 'Монтаж відео', icon: Scissors },
    { id: 'websites', name: 'Розробка сайтів', icon: Code },
    { id: 'apps', name: 'Застосунки & UI/UX', icon: Smartphone },
    { id: 'ai', name: 'AI-контент та креатив', icon: Bot },
  ];

  return (
    <footer id="contacts" className="relative bg-[#04050A] border-t border-white/10 pt-16 pb-24 md:pb-16 overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 ambient-glow-purple rounded-full pointer-events-none gpu-layer" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Studio Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1.5px]">
                  <div className="w-full h-full bg-[#05060D] rounded-[10px] flex items-center justify-center text-xl">
                    🎵
                  </div>
                </div>
                <div>
                  <span className="font-display font-black text-2xl tracking-tight text-white">
                    Song<span className="text-cyan-400">4U</span>
                  </span>
                  <span className="block text-xs uppercase tracking-widest text-purple-400 font-semibold">
                    {BRAND.positioning}
                  </span>
                </div>
              </div>

              <p className="text-sm text-studio-gray-text leading-relaxed max-w-md mb-6">
                {BRAND.slogan}. Допомагаємо перетворити будь-яку вашу ідею на готовий музичний, візуальний або цифровий результат.
              </p>

              {/* Brand Formula Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-studio-gray-light font-mono">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>{BRAND.formula}</span>
              </div>
            </div>

            {/* Quick Contacts Status */}
            <div className="mt-8 flex items-center gap-2 text-xs text-studio-gray-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Студія на зв'язку щодня з 10:00 до 21:00</span>
            </div>
          </div>

          {/* Col 2: Services / Directions (4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="text-purple-400">#</span> Напрямки роботи
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {servicesList.map((srv) => {
                const Icon = srv.icon;
                return (
                  <li key={srv.id}>
                    <button
                      onClick={() => {
                        if (srv.id === 'music' && !MUSIC_ORDER_MODULE_ENABLED) {
                          scrollToSection('services');
                          return;
                        }
                        if (onSelectService) onSelectService(srv.id as ServiceId);
                        else scrollToSection('services');
                      }}
                      className="group flex items-center gap-2 text-sm text-studio-gray-text hover:text-cyan-300 transition-colors text-left"
                    >
                      <Icon className="w-3.5 h-3.5 text-studio-gray-muted group-hover:text-cyan-400 transition-colors" />
                      <span>{srv.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: Official Channels & CTA (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1 flex items-center gap-2">
              <span className="text-cyan-400">@</span> Контакти студії
            </h4>

            {/* Telegram Main Link */}
            <a
              href={BRAND.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl bg-gradient-to-br from-purple-950/40 via-[#0B0F24] to-[#0088cc]/20 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-neon-cyan"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5" /> Головний контакт
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-studio-gray-muted group-hover:text-white transition-colors" />
              </div>
              <span className="block font-display font-extrabold text-base text-white group-hover:text-cyan-200">
                {BRAND.telegram.username}
              </span>
              <span className="text-xs text-studio-gray-text mt-1 block">
                Замовлення пісень, відео, сайтів та AI
              </span>
            </a>

            {/* TikTok Link */}
            <a
              href={BRAND.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-pink-500/40 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">📱</span>
                <div>
                  <span className="block text-xs font-medium text-studio-gray-text">Офіційний TikTok</span>
                  <span className="font-semibold text-sm text-white group-hover:text-pink-300">
                    {BRAND.tiktok.username}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-studio-gray-muted group-hover:text-white" />
            </a>

          </div>

        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-studio-gray-muted">
          <div className="flex items-center gap-2">
            <span>© {currentYear} Song4U Creative Studio. Всі права захищено.</span>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => scrollToSection('hero')} 
              className="hover:text-white transition-colors"
            >
              Вгору ↑
            </button>
            <span className="text-white/20">•</span>
            <span className="text-studio-gray-text">
              Створено з любов'ю та AI в Україні 🇺🇦
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
