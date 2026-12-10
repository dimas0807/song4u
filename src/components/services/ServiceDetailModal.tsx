import React, { useEffect, useState } from 'react';
import { 
  X, Send, Headphones, Camera, Video, Scissors, Code, Smartphone, Bot, Gamepad2,
  CheckCircle2, Play, Pause, Sparkles, Layers, Users
} from 'lucide-react';
import type { ServiceItem } from '../../types';
import { BRAND } from '../../data/brandInfo';
import { audioSynth } from '../../utils/audioSynth';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectPortfolio?: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ 
  service, 
  onClose
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioTime, setAudioTime] = useState('00:00');
  const [audioProgress, setAudioProgress] = useState(0);

  // Close on Escape key
  useEffect(() => {
    if (!service || (service.id === 'music' && !MUSIC_ORDER_MODULE_ENABLED)) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service]);

  const handleClose = () => {
    if (isPlayingAudio) {
      audioSynth.stopPlayback();
      setIsPlayingAudio(false);
    }
    onClose();
  };

  if (!service || (service.id === 'music' && !MUSIC_ORDER_MODULE_ENABLED)) return null;

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      audioSynth.stopPlayback();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      audioSynth.startPlayback('ballad', (percent, timeStr) => {
        setAudioProgress(percent);
        setAudioTime(timeStr);
        if (percent >= 100) {
          setIsPlayingAudio(false);
        }
      });
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gamepad2': return Gamepad2;
      case 'Headphones': return Headphones;
      case 'Camera': return Camera;
      case 'Video': return Video;
      case 'Scissors': return Scissors;
      case 'Code': return Code;
      case 'Smartphone': return Smartphone;
      case 'Bot': return Bot;
      default: return Headphones;
    }
  };

  const IconComponent = getIcon(service.iconName);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
    >
      
      {/* Dark Blur Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-xl transition-opacity animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#090C1B] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92dvh] flex flex-col my-auto">
        
        {/* Modal Top Sticky Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#070914]/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center justify-center">
              <IconComponent className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm text-white tracking-wide">
              {service.title}
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-white/[0.06] text-studio-gray-text">
              {service.badge}
            </span>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-studio-gray-text hover:text-white border border-white/10 active:scale-95 transition-all"
            aria-label="Закрити вікно"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Big Hero Banner inside modal */}
          <div className={`relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${service.gradient} border border-white/10 overflow-hidden`}>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 border border-white/10 text-xs font-semibold text-cyan-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Напрямок Song4U</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-white mb-3 leading-tight">
                {service.heroTitle}
              </h2>
              <p className="text-sm sm:text-base text-studio-gray-light max-w-2xl leading-relaxed">
                {service.heroSubtitle}
              </p>
            </div>
          </div>

          {/* Interactive Music Player (if Music service) */}
          {service.id === 'music' && (
            <div className="p-5 rounded-2xl bg-[#0D1127] border border-purple-500/30 shadow-neon-purple">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    onClick={handleToggleAudio}
                    className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white flex items-center justify-center shadow-glow-button hover:scale-105 active:scale-95 transition-transform"
                    aria-label={isPlayingAudio ? 'Зупинити' : 'Слухати демо'}
                  >
                    {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-white">«Обійми мене міцніше»</h4>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-300 font-semibold">
                        Demo
                      </span>
                    </div>
                    <p className="text-xs text-studio-gray-muted mt-0.5">
                      Song4U Studio • Акустична поп-балада
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="flex-1 sm:w-36 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300"
                      style={{ width: `${audioProgress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-studio-gray-text min-w-[36px]">
                    {audioTime}
                  </span>
                </div>
              </div>

              {/* Waveform graphic representation */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-1.5 h-10">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span 
                    key={i} 
                    className={`w-1 rounded-full bg-gradient-to-t from-purple-600 to-cyan-400 transition-all ${
                      isPlayingAudio ? 'animate-wave-bar' : 'h-3 opacity-30'
                    }`}
                    style={{ 
                      animationDelay: `${(i % 5) * 0.15}s`,
                      height: isPlayingAudio ? undefined : `${8 + (i % 6) * 4}px`
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Section 1: What We Do (Що входить / Що створюємо) */}
          <div>
            <h3 className="font-display font-extrabold text-lg text-white mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-400" />
              <span>Що саме ми створюємо в цьому напрямку:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.whatWeDo.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-studio-gray-light">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: For Whom (Для кого) */}
          <div>
            <h3 className="font-display font-extrabold text-lg text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>Для кого це ідеально підходить:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.targetAudience.map((aud, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs sm:text-sm text-studio-gray-light flex items-center gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span>{aud}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Process (Як ми створюємо) */}
          <div>
            <h3 className="font-display font-extrabold text-lg text-white mb-4 flex items-center gap-2">
              <span className="text-pink-400 font-mono">01-05</span>
              <span>Покроковий процес створення:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {service.process.map((step) => (
                <div 
                  key={step.step}
                  className="p-4 rounded-xl bg-[#0C0F22] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono font-bold text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2 block">
                      КРОК {step.step}
                    </span>
                    <h4 className="font-bold text-sm text-white mb-1.5">{step.title}</h4>
                    <p className="text-xs text-studio-gray-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Sticky Bottom CTA Bar */}
        <div className="p-4 sm:p-6 border-t border-white/10 bg-[#070914] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-20">
          <div>
            <span className="text-xs text-studio-gray-muted block">
              Готові розпочати або є запитання?
            </span>
            <span className="text-sm font-bold text-white">
              Обговоріть проєкт з продюсером Song4U
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={BRAND.getTelegramLink(service.telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{service.ctaText}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
