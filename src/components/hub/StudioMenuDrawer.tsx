import React, { useEffect } from 'react';
import {
  Camera,
  ChevronRight,
  Code,
  Gamepad2,
  Headphones,
  Send,
  Smartphone,
  Sparkles,
  UserPlus,
  Video,
  X,
} from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { SERVICES_DATA } from '../../data/servicesData';
import type { ServiceItem } from '../../types';
import { scrollToSection } from '../../utils/helpers';

interface StudioMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: ServiceItem) => void;
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Gamepad2':
      return Gamepad2;
    case 'Headphones':
      return Headphones;
    case 'Camera':
      return Camera;
    case 'Video':
      return Video;
    case 'Code':
      return Code;
    case 'Smartphone':
      return Smartphone;
    default:
      return Sparkles;
  }
};

const getAccent = (accent: 'purple' | 'cyan' | 'pink') => {
  switch (accent) {
    case 'cyan':
      return {
        icon: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
        border: 'hover:border-cyan-400/45',
        badge: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
      };
    case 'pink':
      return {
        icon: 'bg-pink-500/15 text-pink-300 border-pink-400/35',
        border: 'hover:border-pink-400/45',
        badge: 'text-pink-300 bg-pink-500/10 border-pink-500/25',
      };
    case 'purple':
    default:
      return {
        icon: 'bg-purple-500/15 text-purple-300 border-purple-400/35',
        border: 'hover:border-purple-400/45',
        badge: 'text-purple-300 bg-purple-500/10 border-purple-500/25',
      };
  }
};

export const StudioMenuDrawer: React.FC<StudioMenuDrawerProps> = ({
  isOpen,
  onClose,
  onSelectService,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleJump = (sectionId: string) => {
    onClose();
    window.setTimeout(() => scrollToSection(sectionId), 120);
  };

  const handleOpenService = (service: ServiceItem) => {
    onClose();
    window.setTimeout(() => onSelectService(service), 80);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Студія Song4U — напрямки та послуги"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Slide-over Studio Panel */}
      <div className="relative z-10 w-full max-w-md h-[100dvh] bg-[#070914] border-l border-white/12 shadow-2xl flex flex-col">
        {/* Sticky Top Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-4 border-b border-white/10 bg-[#070914]/95 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-[1.5px] flex-shrink-0">
              <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#05060D]">
                <img
                  src="/images/song4u_avatar.jpg"
                  alt="Song4U Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-extrabold text-base sm:text-lg text-white leading-tight truncate">
                Студія Song
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  4U
                </span>
              </h2>
              <p className="text-[11px] text-studio-gray-text truncate">
                Дизайн, ігри для TikTok, музика та AI
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="touch-manipulation p-2 rounded-xl bg-white/[0.06] hover:bg-white/12 text-studio-gray-text hover:text-white border border-white/10 active:scale-95 transition-all"
            aria-label="Закрити меню"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-5">
          {/* Quick Page Navigation Pills */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Донат', id: 'donate' },
              { label: 'Замовити', id: 'orders' },
              { label: 'Проєкти', id: 'portfolio' },
            ].map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleJump(nav.id)}
                className="touch-manipulation py-2 px-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-semibold text-studio-gray-light hover:text-white transition-colors"
              >
                {nav.label}
              </button>
            ))}
          </div>

          {/* Premium Studio Services List */}
          <div>
            <div className="mb-3">
              <h3 className="font-display font-extrabold text-base text-white">
                Що створює студія Song4U
              </h3>
              <p className="text-xs text-studio-gray-text mt-0.5">
                Обери напрямок, щоб переглянути детальний опис та умови
              </p>
            </div>

            <div className="space-y-2.5">
              {SERVICES_DATA.map((service) => {
                const Icon = getIcon(service.iconName);
                const accent = getAccent(service.accentColor);

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleOpenService(service)}
                    className={`touch-manipulation group w-full text-left p-3.5 rounded-2xl bg-[#0B0E20]/90 border border-white/10 ${accent.border} transition-all active:scale-[0.99]`}
                  >
                    <div className="flex items-start justify-between gap-2.5 mb-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${accent.icon}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-display font-bold text-sm sm:text-base text-white group-hover:text-cyan-200 transition-colors block">
                            {service.title}
                          </span>
                          <span
                            className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${accent.badge}`}
                          >
                            {service.badge}
                          </span>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-studio-gray-muted group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
                    </div>

                    <p className="text-xs text-studio-gray-text leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div
          className="px-4 sm:px-5 pt-3 pb-4 border-t border-white/10 bg-[#060812] space-y-2"
          style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        >
          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/30 shadow-glow-button active:scale-[0.98] transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Написати в Telegram ({BRAND.telegram.username})</span>
          </a>

          <a
            href={BRAND.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl font-semibold text-xs text-studio-gray-light hover:text-white bg-white/[0.04] border border-white/10 transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5 text-pink-400" />
            <span>Підписатися в TikTok {BRAND.tiktok.username}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
