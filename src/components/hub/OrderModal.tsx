import React, { useEffect, useState } from 'react';
import { Check, Copy, Send, X } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import type { QuickOrderItem } from '../../types';

interface OrderModalProps {
  order: QuickOrderItem | null;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ order, onClose }) => {
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!order) return;
    setNote('');
    setCopied(false);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [order, onClose]);

  if (!order) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.donate.cardRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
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
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const fullMessage = note.trim()
    ? `${order.telegramPrefix} Деталі: ${note.trim()}`
    : `${order.telegramPrefix} Напишу деталі сюди!`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full sm:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#090C1B] border border-white/15 p-5 sm:p-6 shadow-2xl"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3
                id="order-modal-title"
                className="font-display font-extrabold text-lg sm:text-xl text-white"
              >
                {order.title}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold tabular-nums bg-purple-500/20 text-purple-200 border border-purple-400/35">
                {order.priceLabel}
              </span>
            </div>
            <p className="text-xs text-studio-gray-text leading-relaxed">
              {order.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="touch-manipulation p-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-studio-gray-text hover:text-white border border-white/10 transition-colors flex-shrink-0"
            aria-label="Закрити"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Copy Card (only for fixed-price orders, not negotiable Ads) */}
        {!order.isNegotiable ? (
          <div className="mb-4">
            <div className="text-xs font-semibold text-studio-gray-light mb-2">
              1. Скопіюй картку та зроби переказ ({order.priceLabel})
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="touch-manipulation w-full flex items-center justify-between gap-2 p-3 sm:p-3.5 rounded-2xl bg-[#050711] border border-white/12 hover:border-cyan-400/50 transition-colors"
            >
              <span className="font-mono font-bold text-sm sm:text-lg tracking-wider text-white tabular-nums">
                {BRAND.donate.cardNumber}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold flex-shrink-0 ${
                  copied
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                    : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Готово</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Копіювати</span>
                  </>
                )}
              </span>
            </button>
          </div>
        ) : (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-100 leading-relaxed">
            Умови, формат та вартість реклами на сторінці або в ефірі
            обговорюємо особисто в Telegram. Вже можете писати!
          </div>
        )}

        {/* Step 2: Details */}
        <div className="mb-5">
          <label
            htmlFor="order-note"
            className="block text-xs font-semibold text-studio-gray-light mb-2"
          >
            {order.isNegotiable ? order.inputLabel : `2. ${order.inputLabel}`}
          </label>
          <textarea
            id="order-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={order.inputPlaceholder}
            className="w-full rounded-2xl bg-[#050711] border border-white/12 focus:border-purple-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-studio-gray-muted resize-none"
          />
        </div>

        {/* Step 3: Send to Telegram */}
        <a
          href={BRAND.getTelegramLink(fullMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-manipulation w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 border border-cyan-300/30 shadow-glow-button hover:brightness-110 active:scale-[0.98] transition-all text-center"
        >
          <Send className="w-4 h-4 flex-shrink-0" />
          <span>
            {order.isNegotiable
              ? `Обговорити в Telegram (${BRAND.telegram.username})`
              : `Надіслати в Telegram (${BRAND.telegram.username})`}
          </span>
        </a>
      </div>
    </div>
  );
};
