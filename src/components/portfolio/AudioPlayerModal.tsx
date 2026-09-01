import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Send, Disc } from 'lucide-react';
import type { AudioTrack } from '../../types';
import { BRAND } from '../../data/brandInfo';
import { audioSynth } from '../../utils/audioSynth';

interface AudioPlayerModalProps {
  track: AudioTrack | null;
  onClose: () => void;
}

export const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({ track, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState('00:00');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (track) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [track]);

  const handleClose = () => {
    if (isPlaying) {
      audioSynth.stopPlayback();
      setIsPlaying(false);
    }
    onClose();
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioSynth.stopPlayback();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const genre = track?.title.toLowerCase().includes('рок') ? 'rock' : 'ballad';
      audioSynth.startPlayback(genre, (percent, timeStr) => {
        setProgress(percent);
        setCurrentTimeStr(timeStr);
        if (percent >= 100) {
          setIsPlaying(false);
        }
      });
    }
  };

  if (!track) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-xl animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-[#0A0D1F] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 my-auto overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-purple-600/30 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <Disc className={`w-4 h-4 ${isPlaying ? 'animate-spin' : ''}`} />
            <span>Song4U Audio Player</span>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-xl bg-white/[0.05] text-studio-gray-text hover:text-white border border-white/10"
            aria-label="Закрити плеєр"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Track Visual Artwork */}
        <div className="my-6 relative flex justify-center">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/15 shadow-neon-purple bg-[#05060D] group">
            <img
              src={track.coverUrl}
              alt={track.title}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isPlaying ? 'scale-105' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Center Play Indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={handleTogglePlay}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white flex items-center justify-center shadow-glow-button hover:scale-110 active:scale-95 transition-transform"
                aria-label={isPlaying ? 'Пауза' : 'Слухати'}
              >
                {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
              </button>
            </div>
          </div>
        </div>

        {/* Track Details */}
        <div className="text-center relative z-10 mb-6">
          <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-1">
            {track.title}
          </h3>
          <p className="text-sm text-cyan-300 font-medium mb-3">
            {track.author}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-4">
            {track.tags.map((tag, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-studio-gray-light">
                {tag}
              </span>
            ))}
          </div>

          {track.description && (
            <p className="text-xs text-studio-gray-muted max-w-sm mx-auto leading-relaxed">
              {track.description}
            </p>
          )}
        </div>

        {/* Progress & Waveform */}
        <div className="space-y-3 relative z-10 mb-6">
          {/* Waveform Equalizer Bars */}
          <div className="flex items-center justify-center gap-1 h-8">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div
                key={idx}
                className={`w-1 rounded-full bg-gradient-to-t from-purple-500 to-cyan-400 transition-all ${
                  isPlaying ? 'animate-wave-bar' : 'h-2 opacity-30'
                }`}
                style={{
                  animationDelay: `${(idx % 6) * 0.1}s`,
                  height: isPlaying ? undefined : `${6 + (idx % 4) * 3}px`
                }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-studio-gray-text min-w-[36px]">
              {currentTimeStr}
            </span>
            <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden relative cursor-pointer">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-studio-gray-text min-w-[36px]">
              {track.duration}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="relative z-10 pt-4 border-t border-white/10">
          <a
            href={BRAND.getTelegramLink(`Привіт! Послухав трек «${track.title}» в Song4U. Хочу замовити схожу авторську пісню під мою історію!`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Хочу таку пісню → Telegram</span>
          </a>
        </div>

      </div>
    </div>
  );
};
