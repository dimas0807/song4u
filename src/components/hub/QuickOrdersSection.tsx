import React from 'react';
import {
  Cake,
  ChevronRight,
  ListMusic,
  Megaphone,
  MessageCircleHeart,
  Mic,
} from 'lucide-react';
import { QUICK_ORDERS } from '../../data/hubData';
import type { QuickOrderAccent, QuickOrderItem } from '../../types';

interface QuickOrdersSectionProps {
  onSelectOrder: (order: QuickOrderItem) => void;
}

const iconMap = {
  ListMusic,
  MessageCircleHeart,
  Cake,
  Mic,
  Megaphone,
};

const accentStyles: Record<
  QuickOrderAccent,
  { iconBox: string; price: string; borderHover: string; cardBg?: string }
> = {
  cyan: {
    iconBox: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    price: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35',
    borderHover: 'hover:border-cyan-400/45',
  },
  emerald: {
    iconBox: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    price: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35',
    borderHover: 'hover:border-emerald-400/45',
  },
  pink: {
    iconBox: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
    price: 'bg-pink-500/15 text-pink-200 border-pink-400/35',
    borderHover: 'hover:border-pink-400/45',
  },
  purple: {
    iconBox: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
    price: 'bg-purple-500/15 text-purple-200 border-purple-400/35',
    borderHover: 'hover:border-purple-400/45',
  },
  amber: {
    iconBox: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    price: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
    borderHover: 'hover:border-amber-400/50',
    cardBg: 'bg-gradient-to-r from-[#141022] via-[#0B0E1E] to-[#111524]',
  },
};

export const QuickOrdersSection: React.FC<QuickOrdersSectionProps> = ({
  onSelectOrder,
}) => {
  return (
    <section id="orders" className="relative py-6 sm:py-8">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 mb-4">
          <div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              Замовити прямо зараз
            </h2>
            <p className="text-xs sm:text-sm text-studio-gray-text mt-0.5">
              Обирай потрібний варіант, переказуй на картку та пиши в Telegram
            </p>
          </div>
          <span className="text-xs text-studio-gray-muted">
            Особисто від автора · швидка відповідь
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_ORDERS.map((item) => {
            const Icon = iconMap[item.iconName];
            const style = accentStyles[item.accent];
            const isFullWidth = Boolean(item.isNegotiable);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOrder(item)}
                className={`touch-manipulation group text-left p-3.5 sm:p-4 rounded-2xl border border-white/10 ${
                  style.cardBg ?? 'bg-[#090C1B]/90'
                } ${style.borderHover} ${
                  isFullWidth ? 'sm:col-span-2' : ''
                } transition-all duration-200 active:scale-[0.99] flex items-center justify-between gap-3 shadow-card-glow`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${style.iconBox}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-0.5">
                      <span className="font-bold text-sm sm:text-base text-white group-hover:text-cyan-200 transition-colors leading-snug">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/[0.08] text-studio-gray-light border border-white/15">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-studio-gray-text leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-xl text-xs font-extrabold tabular-nums border whitespace-nowrap ${style.price}`}
                  >
                    {item.priceLabel}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-studio-gray-muted group-hover:text-white transition-colors">
                    <span>{item.isNegotiable ? 'Написати' : 'Обрати'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
