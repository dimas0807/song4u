import React from 'react';
import { Play, Eye, SlidersHorizontal, Video, Code } from 'lucide-react';
import type { PortfolioItem } from '../../types';

interface PortfolioCardProps {
  item: PortfolioItem;
  onOpen: (item: PortfolioItem) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, onOpen }) => {
  const getBadgeStyle = (badgeType: string) => {
    switch (badgeType) {
      case 'demo':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'ai-concept':
        return 'bg-pink-500/20 text-pink-300 border-pink-500/40';
      case 'release':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'concept':
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
    }
  };

  const getMediaIcon = (mediaType: string) => {
    switch (mediaType) {
      case 'audio': return Play;
      case 'video': return Video;
      case 'before-after': return SlidersHorizontal;
      case 'interactive-mockup': return Code;
      case 'image':
      default: return Eye;
    }
  };

  const MediaIcon = getMediaIcon(item.mediaType);

  return (
    <div
      onClick={() => onOpen(item)}
      className="group relative flex flex-col justify-between rounded-3xl bg-[#090C1A] border border-white/10 hover:border-purple-500/50 overflow-hidden cursor-pointer transition-all duration-300 shadow-card-glow hover:-translate-y-1.5 hover:shadow-neon-combo"
    >
      {/* Media Thumbnail Container */}
      <div className="relative aspect-[4/3] w-full bg-[#05060D] overflow-hidden">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Ambient Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090C1A] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-white border border-white/10">
            {item.categoryLabel}
          </span>

          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border backdrop-blur-md ${getBadgeStyle(item.badgeType)}`}>
            {item.badgeLabel}
          </span>
        </div>

        {/* Center Hover Action Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white flex items-center justify-center shadow-glow-button transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <MediaIcon className="w-6 h-6 ml-0.5" />
          </div>
        </div>
      </div>

      {/* Content Info */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-200 transition-colors mb-2 line-clamp-1">
          {item.title}
        </h3>

        <p className="text-xs text-studio-gray-text leading-relaxed line-clamp-2 mb-4">
          {item.description}
        </p>

        {/* Bottom Details Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-studio-gray-muted truncate max-w-[180px]">
            {item.details[0] || 'Детальніше про проєкт'}
          </span>
          <span className="font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
            Відкрити →
          </span>
        </div>
      </div>
    </div>
  );
};
