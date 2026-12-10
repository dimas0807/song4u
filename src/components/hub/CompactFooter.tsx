import React from 'react';
import { Heart, Send, UserPlus } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

interface CompactFooterProps {
  onQuickDonate: () => void;
}

export const CompactFooter: React.FC<CompactFooterProps> = ({
  onQuickDonate,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contacts"
      className="relative mt-6 border-t border-white/10 bg-[#04050B] pt-8 pb-24 md:pb-10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0C0F24] via-[#090C1C] to-[#0B1122] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-white">
              Є ідея, замовлення чи питання?
            </h3>
            <p className="text-xs sm:text-sm text-studio-gray-text mt-1">
              Пиши напряму в Telegram {BRAND.telegram.username} або підписуйся в
              TikTok {BRAND.tiktok.username}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onQuickDonate}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-purple-600/80 hover:bg-purple-600 border border-purple-400/35 transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Донат</span>
            </button>

            <a
              href={BRAND.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/30 shadow-glow-button hover:brightness-110 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Telegram</span>
            </a>

            <a
              href={BRAND.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors"
            >
              <UserPlus className="w-4 h-4 text-pink-400" />
              <span>TikTok</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-studio-gray-muted">
          <span>© {year} Song4U · Ігри для TikTok, музика та веб-проєкти</span>
          <span className="text-studio-gray-text">Україна 🇺🇦</span>
        </div>
      </div>
    </footer>
  );
};
