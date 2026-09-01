import React from 'react';
import { Send, Lightbulb, MessageSquare, Flame, CheckCircle, Sparkles } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Ідея',
      desc: 'Ви розповідаєте, що саме хочете створити: пісню для коханої людини, вірусний ролик для TikTok, сайт або AI-візуал.',
      icon: Lightbulb,
      glow: 'border-purple-500/30 text-purple-400 bg-purple-500/10'
    },
    {
      num: '02',
      title: 'Обговорення',
      desc: 'Ми уточнюємо деталі, стиль, тривалість, референси та узгоджуємо комфортні терміни виконання вашого проєкту.',
      icon: MessageSquare,
      glow: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10'
    },
    {
      num: '03',
      title: 'Створення',
      desc: 'Працюємо над проєктом: пишемо слова, створюємо музику, монтуємо відео, генеруємо AI-матеріали чи пишемо код.',
      icon: Flame,
      glow: 'border-pink-500/30 text-pink-400 bg-pink-500/10'
    },
    {
      num: '04',
      title: 'Результат',
      desc: 'Ви отримуєте готовий матеріал найвищої якості, який викликає щирі емоції та готовий до релізу чи подарунку.',
      icon: CheckCircle,
      glow: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
    }
  ];

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#05060D]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-900/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ПРОЗОРИЙ ПРОЦЕС</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Як ми працюємо
          </h2>

          <p className="text-base sm:text-lg text-studio-gray-text leading-relaxed">
            Простий і зрозумілий шлях від першої ідеї у вашій голові до бездоганного готового продукту.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-14">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group relative flex flex-col justify-between p-7 rounded-3xl bg-[#090C1A]/90 border border-white/10 hover:border-purple-500/40 backdrop-blur-xl transition-all duration-300 shadow-card-glow hover:-translate-y-1"
              >
                {/* Step Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono font-black text-3xl sm:text-4xl text-white/20 group-hover:text-cyan-400/60 transition-colors">
                      {step.num}
                    </span>

                    <div className={`w-12 h-12 rounded-2xl ${step.glow} border flex items-center justify-center transition-transform group-hover:scale-110`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-studio-gray-text leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Progress bar line connection indicator */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-studio-gray-muted">
                  <span>ЕТАП {step.num} / 04</span>
                  {idx < steps.length - 1 && (
                    <span className="text-purple-400 hidden lg:inline-block">→</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Start Project CTA Button */}
        <div className="text-center">
          <a
            href={BRAND.getTelegramLink('Привіт! Хочу почати проєкт у Song4U. Давайте обговоримо!')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:shadow-neon-cyan active:scale-95 transition-all duration-300"
          >
            <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            <span>Почати проєкт</span>
            <span className="text-cyan-200 group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

      </div>
    </section>
  );
};
