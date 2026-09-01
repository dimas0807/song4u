import React, { useState, useEffect } from 'react';
import { X, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  categoryLabel?: string;
  badgeLabel: string;
  description: string;
  details: string[];
  gallery: string[];
  initialIndex?: number;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  title,
  badgeLabel,
  description,
  details,
  gallery,
  initialIndex = 0
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, gallery.length]);

  if (!isOpen || gallery.length === 0) return null;

  const currentImage = gallery[currentIndex] || gallery[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-xl animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#080B1A] border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col max-h-[95vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#060814]">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              {badgeLabel}
            </span>
            <h3 className="font-bold text-sm text-white truncate max-w-xs sm:max-w-md">
              {title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/[0.05] text-studio-gray-text hover:text-white border border-white/10"
            aria-label="Закрити перегляд"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Image Area with Navigation */}
        <div className="relative flex-1 bg-black/80 flex items-center justify-center min-h-[300px] sm:min-h-[480px] p-2 sm:p-4 overflow-hidden">
          <img
            src={currentImage}
            alt={`${title} - робота ${currentIndex + 1}`}
            className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl transition-all duration-300"
          />

          {/* Prev/Next arrows if multiple images */}
          {gallery.length > 1 && (
            <>
              <button
                onClick={() => setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 active:scale-95 transition-all"
                aria-label="Попереднє фото"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % gallery.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 active:scale-95 transition-all"
                aria-label="Наступне фото"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Selector Strip (if > 1) */}
        {gallery.length > 1 && (
          <div className="px-6 py-2 bg-[#060814] flex items-center justify-center gap-2 border-t border-white/5 overflow-x-auto">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  idx === currentIndex ? 'border-cyan-400 scale-105 shadow-neon-cyan' : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Footer Info & CTA */}
        <div className="p-6 bg-[#060814] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
          <div>
            <p className="text-xs sm:text-sm text-studio-gray-text leading-relaxed max-w-lg mb-2">
              {description}
            </p>
            <div className="flex flex-wrap gap-2">
              {details.map((d, i) => (
                <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-studio-gray-muted">
                  {d}
                </span>
              ))}
            </div>
          </div>

          <a
            href={BRAND.getTelegramLink(`Привіт! Сподобалась робота «${title}» в Song4U. Хочу замовити схожий візуал / послугу!`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:scale-105 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Обговорити проєкт → Telegram</span>
          </a>
        </div>

      </div>
    </div>
  );
};
