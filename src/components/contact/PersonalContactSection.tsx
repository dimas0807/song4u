import React from 'react';
import { Send, MessageSquareText, UserCheck } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const PersonalContactSection: React.FC = () => {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden bg-[#05060D]">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-900/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="p-8 sm:p-12 rounded-3xl bg-[#090C1B]/95 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl shadow-card-glow text-center transition-all duration-300">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-bold text-purple-300 mb-6">
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>ПРЯМИЙ ДІАЛОГ</span>
          </div>

          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight mb-4">
            Є питання або цікава ідея?
          </h2>

          <p className="text-sm sm:text-base text-studio-gray-text max-w-xl mx-auto leading-relaxed mb-3">
            Напишіть нам особисто. Якщо хочете дізнатися більше про Song4U, обговорити власний проєкт або просто маєте цікаву ідею — зв'яжіться з нами напряму.
          </p>

          <p className="text-xs text-cyan-300 font-semibold mb-8 flex items-center justify-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Особистий зв'язок із розробником / автором проєкту</span>
          </p>

          <a
            href={BRAND.getTelegramLink('Привіт! Хочу особисто поспілкуватися та обговорити ідею / проєкт для Song4U!')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:shadow-neon-cyan active:scale-95 transition-all duration-300"
          >
            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            <span>Написати в Telegram</span>
            <span className="text-cyan-200 group-hover:translate-x-1 transition-transform">→</span>
          </a>

        </div>

      </div>
    </section>
  );
};
