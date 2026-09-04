import React from 'react';
import { Send, ArrowDown, Sparkles, Mic, Headphones, ShieldCheck, Zap } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { scrollToSection } from '../../utils/helpers';
import { QuickCategories } from './QuickCategories';
import type { ServiceId } from '../../types';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface HeroProps {
  onSelectService: (id: ServiceId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectService }) => {
  return (
    <section id="hero" className="relative min-h-[90vh] pt-28 pb-12 flex flex-col justify-between overflow-hidden">
      
      {/* Background Neon Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] ambient-glow-combo rounded-full pointer-events-none opacity-80 gpu-layer" />
      <div className="absolute top-12 right-10 w-72 h-72 ambient-glow-purple rounded-full pointer-events-none gpu-layer" />
      <div className="absolute bottom-20 left-10 w-80 h-80 ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />
      
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Content (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 backdrop-blur-md mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs uppercase tracking-widest font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300">
                МОЛОДА КРЕАТИВНА СТУДІЯ
              </span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.12] mb-6">
              Створюємо те, що хочеться{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 neon-text-purple">
                  запам'ятати
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full opacity-60 blur-[1px]" />
              </span>
            </h1>

            {/* Subtitle */}
            <div className="space-y-2 mb-8 max-w-2xl">
              <p className="text-base sm:text-lg lg:text-xl text-white font-medium leading-relaxed">
                Song4U — молода креативна студія, яка створює музику, фото, відео, digital-проєкти та AI-контент.
              </p>
              <p className="text-sm sm:text-base text-studio-gray-text leading-relaxed">
                Постійно розвиваємося, експериментуємо та створюємо нові рішення.
              </p>
            </div>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              {/* Primary Telegram CTA */}
              <a
                href={BRAND.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:shadow-neon-cyan active:scale-[0.98] transition-all duration-300 border border-cyan-300/30"
              >
                <Send className="w-5 h-5 transition-transform group-hover:scale-110 group-hover:translate-x-0.5" />
                <span>Написати в Telegram</span>
                <span className="text-cyan-200 group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* Secondary Services Button */}
              <button
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-base text-studio-gray-light bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 hover:border-purple-500/40 active:scale-[0.98] transition-all duration-300"
              >
                <span>Наші послуги</span>
                <ArrowDown className="w-4 h-4 text-purple-400 animate-bounce" />
              </button>
            </div>

            {/* Trust Factors / Highlights */}
            <div className="pt-4 border-t border-white/10 w-full flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-studio-gray-muted">
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Швидкий зв'язок та старт</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Індивідуальний підхід</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Сучасні AI &amp; Digital інструменти</span>
              </div>
            </div>

          </div>

          {/* Right Visual (5 cols on desktop) - Mascot & Studio Atmosphere */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Outer Glow Halo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 via-cyan-500/20 to-pink-500/20 rounded-3xl blur-2xl transform scale-95" />

            {/* Main Creative Visual Card */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-white/15 bg-[#0B0D1B]/90 shadow-2xl backdrop-blur-md group">
              
              {/* Reference Studio Mascot Visual */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#05060D]">
                <img
                  src="/images/hero_desktop_reference.jpg"
                  alt="Song4U Studio Robot Mascot at DAW Desk with Microphone"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
                
                {/* Gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D1B] via-transparent to-black/20" />

                {/* Live Floating Badge (Top-Left) */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-cyan-400/40 text-xs font-semibold text-cyan-300 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Creative &amp; AI Studio</span>
                </div>

                {/* Floating Mascot Badge (Bottom-Right) */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-950/80 backdrop-blur-md border border-purple-500/50 text-xs font-bold text-white shadow-neon-purple">
                  <Headphones className="w-3.5 h-3.5 text-purple-300" />
                  <span>Song4U Mascot</span>
                </div>
              </div>

              {/* Bottom Mini Card Overlay info */}
              <div className="p-4 sm:p-5 flex items-center justify-between border-t border-white/10 bg-[#080A16]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                    {MUSIC_ORDER_MODULE_ENABLED ? <Mic className="w-5 h-5" /> : <Sparkles className="w-5 h-5 text-cyan-300" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {MUSIC_ORDER_MODULE_ENABLED ? 'Музика, Відео, Сайти & AI' : 'Креативні напрямки'}
                    </h4>
                    <p className="text-xs text-studio-gray-muted">
                      {MUSIC_ORDER_MODULE_ENABLED ? 'Створюємо нові проєкти' : 'Фото, Відео, Сайти & AI'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => MUSIC_ORDER_MODULE_ENABLED ? onSelectService('music') : scrollToSection('services')}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-colors"
                >
                  Послуги →
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Quick Categories Navigation Pills */}
        <div className="mt-12 sm:mt-16">
          <QuickCategories onSelectService={onSelectService} />
        </div>

      </div>
    </section>
  );
};
