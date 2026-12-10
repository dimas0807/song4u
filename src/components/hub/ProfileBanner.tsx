import React, { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Gamepad2,
  Heart,
  Send,
  UserPlus,
} from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

interface ProfileBannerProps {
  highlightDonate: boolean;
}

export const ProfileBanner: React.FC<ProfileBannerProps> = ({ highlightDonate }) => {
  const [copied, setCopied] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const handleCopyCard = async (amount?: number) => {
    if (amount) {
      setSelectedAmount(amount);
    }
    try {
      await navigator.clipboard.writeText(BRAND.donate.cardRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND.donate.cardRaw;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const donateConfirmMessage = selectedAmount
    ? `Привіт! Підтримав тебе донатом ${selectedAmount} ₴ на картку.`
    : 'Привіт! Закинув донат на підтримку Song4U!';

  return (
    <section
      id="top"
      className="relative pt-20 pb-8 sm:pt-24 sm:pb-10 overflow-hidden"
    >
      {/* Signature Studio Ambient Glows */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[560px] sm:w-[820px] h-[360px] ambient-glow-combo rounded-full pointer-events-none opacity-80 gpu-layer" />
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left: Creator Profile Banner (7 cols) */}
          <div className="lg:col-span-7 relative rounded-3xl bg-[#090C1B]/90 border border-white/10 p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-card-glow backdrop-blur-xl">
            <div className="absolute -top-16 -right-16 w-48 h-48 ambient-glow-purple rounded-full pointer-events-none opacity-70" />

            <div>
              {/* Compact Profile Identity Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 p-[2px] shadow-neon-combo">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#05060D]">
                      <img
                        src="/images/song4u_avatar.jpg"
                        alt="Song4U маскот студії"
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>
                  <span
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#090C1B]"
                    title="На зв'язку"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-white">
                      Song
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                        4U
                      </span>
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-pink-500/15 text-pink-300 border border-pink-500/30">
                      <Gamepad2 className="w-3 h-3" />
                      <span>Ігри для TikTok</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-studio-gray-text">
                    {BRAND.tiktok.username} · {BRAND.telegram.username}
                  </p>
                </div>
              </div>

              {/* Bio text */}
              <p className="text-sm sm:text-base text-studio-gray-light leading-relaxed mb-5 max-w-xl">
                Створюємо інтерактивні ігри для TikTok, музику, відео, монтаж,
                сайти та AI-проєкти. Тут усе в одному місці: донат, замовлення на
                стрім, портфоліо та прямий зв’язок зі мною.
              </p>
            </div>

            {/* Primary Actions: Subscribe TikTok + Telegram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <a
                href={BRAND.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/30 shadow-glow-button hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Написати в Telegram</span>
              </a>

              <a
                href={BRAND.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl font-bold text-sm text-white bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 hover:border-pink-400/40 active:scale-[0.98] transition-all"
              >
                <UserPlus className="w-4 h-4 text-pink-400" />
                <span>Підписатися в TikTok</span>
              </a>
            </div>
          </div>

          {/* Right: Direct Simple Donate Card right at the top! (5 cols) */}
          <div
            id="donate"
            className={`lg:col-span-5 relative rounded-3xl bg-gradient-to-br from-[#12102A] via-[#0B0D1D] to-[#091322] p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-card-glow backdrop-blur-xl transition-all duration-300 border ${
              highlightDonate
                ? 'border-pink-400 shadow-[0_0_32px_rgba(236,72,153,0.4)]'
                : 'border-purple-500/35'
            }`}
          >
            <div className="absolute -bottom-16 -right-12 w-44 h-44 ambient-glow-cyan rounded-full pointer-events-none opacity-65" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/25 to-pink-500/25 border border-pink-400/35 flex items-center justify-center text-pink-300">
                    <Heart className="w-4 h-4 fill-current" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-lg text-white leading-tight">
                      Просто донат
                    </h2>
                    <p className="text-[11px] text-studio-gray-text">
                      Підтримати стрім та розробку гри
                    </p>
                  </div>
                </div>
                <CreditCard className="w-4 h-4 text-cyan-300/70" />
              </div>

              {/* Tactile 1-Tap Card Copy Box */}
              <button
                type="button"
                onClick={() => handleCopyCard()}
                className="w-full text-left p-3.5 rounded-2xl bg-[#060812]/90 border border-white/12 hover:border-cyan-400/50 active:scale-[0.99] transition-all group mb-3"
                aria-label="Скопіювати номер картки"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] text-studio-gray-muted">
                    {BRAND.donate.bankLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                      copied
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                        : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 group-hover:bg-cyan-500/25'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Скопійовано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Копіювати</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="font-mono font-bold text-lg sm:text-xl tracking-wider text-white tabular-nums select-all">
                  {BRAND.donate.cardNumber}
                </div>
              </button>

              {/* Quick Suggested Amounts (copies card on tap) */}
              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {BRAND.donate.quickAmounts.map((amount) => {
                  const isActive = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleCopyCard(amount)}
                      className={`py-2 rounded-xl text-xs font-bold tabular-nums border transition-all active:scale-95 ${
                        isActive
                          ? 'bg-purple-500/25 text-white border-purple-400/60 shadow-neon-purple'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] text-studio-gray-light border-white/10'
                      }`}
                    >
                      {amount} ₴
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
              <span className="text-studio-gray-muted">
                {copied
                  ? 'Номер у буфері — вставляй у банку'
                  : 'Будь-яка сума допомагає проєкту'}
              </span>
              <a
                href={BRAND.getTelegramLink(donateConfirmMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-cyan-300 hover:text-cyan-200 whitespace-nowrap transition-colors"
              >
                Написати в TG
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
