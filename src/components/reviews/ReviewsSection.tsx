import React from 'react';
import { MessageSquare, Star, Send, CheckCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../../data/reviewsData';
import { BRAND } from '../../data/brandInfo';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#05060D]">
      
      {/* Ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>ВІДГУКИ ТА ВРАЖЕННЯ</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Що кажуть клієнти
          </h2>

          <p className="text-base sm:text-lg text-studio-gray-text leading-relaxed">
            Щирі емоції від створених пісень, відео та цифрових продуктів.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between p-7 rounded-3xl bg-[#090C1A]/90 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl transition-all duration-300 shadow-card-glow hover:-translate-y-1"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4 text-cyan-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment text */}
                <p className="text-sm text-studio-gray-light leading-relaxed mb-6 italic">
                  «{rev.comment}»
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center font-bold text-xs text-white">
                    {rev.avatarPlaceholder}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      {rev.verified && (
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      )}
                    </h4>
                    <p className="text-[11px] text-purple-300">{rev.projectType}</p>
                  </div>
                </div>

                <span className="text-[10px] text-studio-gray-muted">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Telegram Direct Feedback Note */}
        <div className="text-center">
          <p className="text-xs text-studio-gray-muted mb-3">
            Хочете залишити відгук або обговорити власний проєкт?
          </p>
          <a
            href={BRAND.getTelegramLink('Привіт! Хочу написати відгук / обговорити створення нового проєкту в Song4U.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Написати відгук у Telegram</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};
