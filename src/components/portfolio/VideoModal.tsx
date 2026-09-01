import React, { useEffect } from 'react';
import { X, Send, Video, Play } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoUrl?: string;
  thumbnail?: string;
  description: string;
  details: string[];
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  title,
  videoUrl,
  thumbnail,
  description,
  details
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-xl animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-[#090C1B] border border-pink-500/30 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#070914]">
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-pink-400" />
            <span className="font-bold text-sm text-white">{title}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/[0.05] text-studio-gray-text hover:text-white border border-white/10"
            aria-label="Закрити відео"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player / Screen View */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          {videoUrl ? (
            <video
              src={videoUrl}
              poster={thumbnail}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={thumbnail}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg animate-pulse">
                  <Play className="w-7 h-7 ml-1" />
                </div>
                <span className="text-xs font-semibold text-white">Відеодемонстрація Song4U</span>
              </div>
            </div>
          )}
        </div>

        {/* Info & CTA Footer */}
        <div className="p-6 bg-[#070914] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
          <div>
            <p className="text-xs sm:text-sm text-studio-gray-text max-w-md leading-relaxed mb-2">
              {description}
            </p>
            <div className="flex flex-wrap gap-2">
              {details.map((d, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-white/[0.05] text-studio-gray-muted">
                  {d}
                </span>
              ))}
            </div>
          </div>

          <a
            href={BRAND.getTelegramLink(`Привіт! Переглянув приклад відео «${title}» в Song4U. Хочу замовити зйомку / відеомонтаж!`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:scale-105 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Замовити відео → Telegram</span>
          </a>
        </div>

      </div>
    </div>
  );
};
