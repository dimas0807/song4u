import React from 'react';
import { Smartphone, Sparkles, Layers, Sliders, ArrowRight, Cpu, Compass } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const OwnProjectsSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#04060E]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[350px] ambient-glow-purple rounded-full pointer-events-none gpu-layer" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[300px] ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="relative p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-b from-[#0B0F26] via-[#090C1F] to-[#070916] border border-cyan-500/30 shadow-2xl backdrop-blur-md overflow-hidden">
          
          {/* Subtle Ambient Rings */}
          <div className="absolute top-0 right-0 w-80 h-80 ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />
          <div className="absolute bottom-0 left-0 w-80 h-80 ambient-glow-purple rounded-full pointer-events-none gpu-layer" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Story (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-5">
                <Compass className="w-3.5 h-3.5" />
                <span>ВЛАСНИЙ РОЗВИТОК &amp; R&amp;D</span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-6">
                Ми створюємо не тільки <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-300 to-pink-400">
                  для клієнтів
                </span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-studio-gray-text leading-relaxed mb-8">
                <p className="font-semibold text-white text-base sm:text-lg">
                  Song4U розвиває і власні digital-проєкти.
                </p>
                <p>
                  Один із напрямків, над яким ми зараз активно працюємо, — власний мобільний застосунок та цифрові інструменти, які допомагатимуть авторам спрощувати щоденну роботу з контентом, звуком та монтажем.
                </p>
                <p>
                  Ми хочемо створювати власні інструменти, які реально вирішують творчі та робочі задачі й роблять процес креативу швидким і доступним.
                </p>
              </div>

              {/* Status Pills */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  У розробці
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-semibold text-purple-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Власний проєкт
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-studio-gray-light">
                  Автоматизація контенту
                </span>
              </div>

              <a
                href={BRAND.getTelegramLink('Привіт! Цікавлять власні digital-проєкти та розробки Song4U. Давайте поспілкуємося!')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Дізнатися більше або запропонувати ідею</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Column: Visual Concept Mockup (5 cols) */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl bg-[#070916] border border-cyan-500/30 p-6 shadow-neon-cyan group">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-white block">Song4U Creator Tool</span>
                      <span className="text-[10px] text-cyan-400 uppercase tracking-wider">Concept in development</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/20 text-purple-300 font-bold">
                    R&amp;D
                  </span>
                </div>

                {/* Simulated tool interface preview */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#0D122B] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Sliders className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-semibold text-studio-gray-light">Швидкий аудіомонтаж</span>
                    </div>
                    <span className="text-[10px] text-studio-gray-muted">AI-assisted</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0D122B] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-semibold text-studio-gray-light">Розумні шаблони хуків</span>
                    </div>
                    <span className="text-[10px] text-studio-gray-muted">TikTok/Reels</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0D122B] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 text-pink-400" />
                      <span className="text-xs font-semibold text-studio-gray-light">AI Voice &amp; Stems</span>
                    </div>
                    <span className="text-[10px] text-studio-gray-muted">Neural Engine</span>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-studio-gray-muted">
                  <span>Song4U Digital Lab</span>
                  <span className="text-cyan-400 font-mono">v0.9 alpha</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
