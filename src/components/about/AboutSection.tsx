import React from 'react';
import { Sparkles, Brain, Heart, Send, Rocket } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const AboutSection: React.FC = () => {
  const advantages = [
    {
      title: 'Гнучкість та драйв',
      desc: 'Ми не зв\'язані корпоративними бюрократіями, тому швидко реагуємо на ваші ідеї та втілюємо їх без зайвих затримок.',
      icon: Rocket,
      color: 'text-pink-400 border-pink-500/30 bg-pink-500/10'
    },
    {
      title: 'AI та інновації',
      desc: 'Постійно тестуємо передові нейромережі та новітні інструменти, щоб створювати візуал та звук нового рівня.',
      icon: Brain,
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10'
    },
    {
      title: 'Щирість та якість',
      desc: 'Вкладаємо душу в кожен створений проєкт, дотримуючись сучасних студійних стандартів продакшну.',
      icon: Heart,
      color: 'text-purple-400 border-purple-500/30 bg-purple-500/10'
    }
  ];

  return (
    <section id="about" className="relative py-20 lg:py-28 overflow-hidden bg-[#05060D]">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Mascot Poster (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Ambient Shadow Box */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-cyan-500/30 rounded-3xl blur-2xl transform scale-95" />

            <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/15 bg-[#090C1A] shadow-2xl group">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#05060D]">
                <img
                  src="/images/mascot_poster_reference.jpg"
                  alt="Song4U Brand Mascot Poster - Create. Share. Shine."
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C1A] via-transparent to-black/30" />

                {/* Bottom Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#090C1A]/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-display font-extrabold text-sm text-white">
                      Song4U Mascot
                    </span>
                    <span className="block text-[11px] text-cyan-300">
                      Створюємо те, що хочеться запам'ятати
                    </span>
                  </div>
                  <span className="text-xl">🤖</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: About Content (7 cols) */}
          <div className="lg:col-span-7">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-bold text-purple-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ПРО SONG4U</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.15] mb-6">
              Ми молода студія. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                І це наша перевага.
              </span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-studio-gray-text leading-relaxed mb-8">
              <p className="font-semibold text-white text-base sm:text-lg">
                Ми не боїмося пробувати нове.
              </p>
              <p>
                Song4U розвивається разом із сучасними технологіями. Ми постійно тестуємо нові інструменти, AI та креативні підходи, щоб створювати цікавіші результати.
              </p>
              <p>
                За цей час ми вже створили понад 1000 музичних робіт, сотні фото та відео, працювали над сайтами та власними digital-ідеями.
              </p>
              <p className="text-cyan-300 font-bold text-base">
                І ми тільки починаємо. Найцікавіше — ще попереду.
              </p>
            </div>

            {/* Formula Block */}
            <div className="p-6 rounded-2xl bg-[#0C1026] border border-purple-500/30 shadow-neon-purple mb-8">
              <span className="text-xs uppercase tracking-widest text-studio-gray-muted font-bold block mb-2">
                ФОРМУЛА НАШОЇ РОБОТИ
              </span>
              <div className="font-display font-black text-lg sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300">
                {BRAND.formula}
              </div>
            </div>

            {/* 3 Core Advantages Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {advantages.map((adv, i) => {
                const Icon = adv.icon;
                return (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className={`w-9 h-9 rounded-lg ${adv.color} border flex items-center justify-center mb-3`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-sm text-white mb-1">{adv.title}</h4>
                    <p className="text-xs text-studio-gray-muted leading-relaxed">{adv.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Telegram Contact Button */}
            <a
              href={BRAND.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Познайомитися в Telegram</span>
              <span>→</span>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};
