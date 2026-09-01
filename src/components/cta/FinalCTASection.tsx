import React from 'react';
import { Send, Sparkles } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const FinalCTASection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-[#05060D]">
      
      {/* Intense Background Glow Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[500px] bg-gradient-radial from-purple-600/25 via-cyan-500/15 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-8 sm:p-14 lg:p-16 rounded-3xl bg-gradient-to-b from-[#0C1028]/95 via-[#090C1F]/90 to-[#060814]/95 border border-purple-500/30 shadow-2xl backdrop-blur-2xl text-center overflow-hidden">
          
          {/* Subtle Ambient Background Ring */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>СТАРТ ВАШОГО ПРОЄКТУ</span>
          </div>

          {/* Big Headline */}
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15] mb-6 max-w-3xl mx-auto">
            Маєте ідею?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 neon-text-purple">
              Давайте знайдемо рішення.
            </span>
          </h2>

          {/* Text */}
          <div className="space-y-2 mb-10 max-w-2xl mx-auto text-base sm:text-lg text-studio-gray-text leading-relaxed">
            <p className="font-medium text-white">
              Розкажіть нам, що ви задумали.
            </p>
            <p>
              Навіть якщо ви ще не знаєте, як саме це реалізувати — напишіть нам. Разом знайдемо найкраще творче та технічне рішення.
            </p>
          </div>

          {/* Big CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={BRAND.getTelegramLink('Привіт! Маю ідею для проєкту. Хочу обговорити її з Song4U!')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:shadow-neon-cyan active:scale-95 transition-all duration-300 border border-cyan-300/40"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:scale-110 transition-transform" />
              <span>Написати в Telegram</span>
              <span className="text-cyan-200 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          {/* Subtext info */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-studio-gray-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Швидка відповідь</span>
            </span>
            <span>•</span>
            <span>Консультація та обговорення ідеї</span>
          </div>

        </div>
      </div>
    </section>
  );
};
