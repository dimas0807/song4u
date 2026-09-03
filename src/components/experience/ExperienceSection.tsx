import React from 'react';
import { Headphones, Camera, Video, Code, Bot, TrendingUp, Zap } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const ExperienceSection: React.FC = () => {
  const stats = [
    {
      value: '1000+',
      label: 'Музичних робіт',
      desc: 'Створених авторських та персональних треків, аранжувань і саундтреків',
      icon: Headphones,
      color: 'text-purple-400',
      borderGlow: 'border-purple-500/30 hover:border-purple-500/60 hover:shadow-neon-purple',
      badgeBg: 'bg-purple-500/10 text-purple-300'
    },
    {
      value: 'Сотні',
      label: 'Створених та оброблених фото',
      desc: 'Художня ретуш, AI-фотосесії, обкладинки та візуальний контент',
      icon: Camera,
      color: 'text-cyan-400',
      borderGlow: 'border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-neon-cyan',
      badgeBg: 'bg-cyan-500/10 text-cyan-300'
    },
    {
      value: 'Сотні',
      label: 'Відео та монтажів',
      desc: 'Динамічні ролики для TikTok, Reels, YouTube та атмосферні промо',
      icon: Video,
      color: 'text-pink-400',
      borderGlow: 'border-pink-500/30 hover:border-pink-500/60 hover:shadow-[0_0_25px_rgba(236,72,153,0.35)]',
      badgeBg: 'bg-pink-500/10 text-pink-300'
    },
    {
      value: 'Сайти',
      label: 'Та digital-проєкти',
      desc: 'Сучасні адаптивні лендінги, веб-сервіси та цифрові рішення під конкретні задачі',
      icon: Code,
      color: 'text-indigo-400',
      borderGlow: 'border-indigo-500/30 hover:border-indigo-500/60 hover:shadow-[0_0_25px_rgba(99,102,241,0.35)]',
      badgeBg: 'bg-indigo-500/10 text-indigo-300'
    },
    {
      value: 'AI-контент',
      label: 'Та нейроексперименти',
      desc: 'Генеративні візуали, AI-персонажі, цифровий маскот та тестування новітніх моделей',
      icon: Bot,
      color: 'text-fuchsia-400',
      borderGlow: 'border-fuchsia-500/30 hover:border-fuchsia-500/60 hover:shadow-[0_0_25px_rgba(217,70,239,0.35)]',
      badgeBg: 'bg-fuchsia-500/10 text-fuchsia-300'
    }
  ];

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#04060E]">
      
      {/* Background neon ambient */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] ambient-glow-purple rounded-full pointer-events-none gpu-layer" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>ПРАКТИЧНИЙ ДОСВІД</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-5">
            Ми тільки починаємо. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Але вже багато створили.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-studio-gray-text leading-relaxed">
            Song4U — молода студія, яка зараз активно розвивається. Ми не намагаємося здаватися великою корпорацією — ми просто робимо свою справу, експериментуємо, вчимося та створюємо все більше.
          </p>
        </div>

        {/* Experience Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`group relative flex flex-col justify-between p-7 rounded-3xl bg-[#090C1A]/90 border ${stat.borderGlow} backdrop-blur-xl transition-all duration-300 shadow-card-glow hover:-translate-y-1.5`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${stat.badgeBg}`}>
                      Практика
                    </span>
                  </div>

                  <div className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-2">
                    {stat.value}
                  </div>

                  <h3 className="font-bold text-base text-studio-gray-light mb-2">
                    {stat.label}
                  </h3>

                  <p className="text-xs sm:text-sm text-studio-gray-muted leading-relaxed">
                    {stat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-studio-gray-muted">
                  <span>Song4U Studio</span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">✓</span>
                </div>
              </div>
            );
          })}

          {/* 6th Highlight Card: Philosophy */}
          <div className="relative flex flex-col justify-between p-7 rounded-3xl bg-gradient-to-br from-purple-950/40 via-[#0B0F24] to-cyan-950/30 border border-purple-500/40 shadow-neon-purple">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-display font-black text-2xl text-white mb-3">
                Постійний рух вперед
              </h3>
              <p className="text-xs sm:text-sm text-studio-gray-light leading-relaxed">
                Кожен новий трек, відео чи сайт для нас — це можливість зробити щось ще якісніше, яскравіше та технологічніше.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <span className="text-xs font-mono font-semibold text-cyan-300">
                {BRAND.slogan}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
