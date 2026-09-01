import React from 'react';
import { Headphones, Camera, Video, Scissors, Code, Smartphone, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ServiceItem } from '../../types';

interface ServiceCardProps {
  service: ServiceItem;
  onOpenDetails: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onOpenDetails }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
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

  const getAccentStyles = (accent: 'purple' | 'cyan' | 'pink') => {
    switch (accent) {
      case 'cyan':
        return {
          borderHover: 'hover:border-cyan-500/50 hover:shadow-neon-cyan',
          iconBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
          badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
          accentText: 'text-cyan-400',
          btnBg: 'hover:bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
        };
      case 'pink':
        return {
          borderHover: 'hover:border-pink-500/50 hover:shadow-[0_0_25px_rgba(236,72,153,0.35)]',
          iconBg: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
          badgeBg: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
          accentText: 'text-pink-400',
          btnBg: 'hover:bg-pink-500/20 text-pink-300 border-pink-500/30',
        };
      case 'purple':
      default:
        return {
          borderHover: 'hover:border-purple-500/50 hover:shadow-neon-purple',
          iconBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
          badgeBg: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
          accentText: 'text-purple-400',
          btnBg: 'hover:bg-purple-500/20 text-purple-300 border-purple-500/30',
        };
    }
  };

  const styles = getAccentStyles(service.accentColor);

  return (
    <div 
      onClick={() => onOpenDetails(service)}
      className={`group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-[#090C1B]/80 border border-white/10 ${styles.borderHover} backdrop-blur-xl transition-all duration-300 cursor-pointer shadow-card-glow hover:-translate-y-1.5`}
    >
      {/* Card Header */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          {/* Service Icon */}
          <div className={`w-14 h-14 rounded-2xl ${styles.iconBg} border flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
            <IconComponent className="w-7 h-7" />
          </div>

          {/* Service Category Badge */}
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles.badgeBg}`}>
            {service.badge}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-extrabold text-2xl text-white group-hover:text-cyan-200 transition-colors mb-3">
          {service.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-studio-gray-text leading-relaxed mb-6">
          {service.shortDescription}
        </p>

        {/* Highlight points preview (first 3) */}
        <div className="space-y-2 mb-6">
          {service.whatWeDo.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-studio-gray-light">
              <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${styles.accentText}`} />
              <span className="line-clamp-1">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Footer: Action Button */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between">
        {/* Tags */}
        <div className="flex items-center gap-1.5 overflow-hidden">
          {service.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-studio-gray-muted truncate">
              {tag}
            </span>
          ))}
        </div>

        {/* Learn More Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails(service);
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 ${styles.btnBg} text-xs font-bold transition-all group-hover:px-4`}
        >
          <span>Детальніше</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
