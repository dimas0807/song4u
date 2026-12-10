import React from 'react';
import {
  Bot,
  Camera,
  ChevronRight,
  Code,
  Gamepad2,
  Headphones,
  Scissors,
  Smartphone,
  Video,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import type { ServiceItem } from '../../types';

interface CompactServicesSectionProps {
  onOpenDetails: (service: ServiceItem) => void;
}

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Gamepad2':
      return Gamepad2;
    case 'Headphones':
      return Headphones;
    case 'Camera':
      return Camera;
    case 'Video':
      return Video;
    case 'Scissors':
      return Scissors;
    case 'Code':
      return Code;
    case 'Smartphone':
      return Smartphone;
    case 'Bot':
      return Bot;
    default:
      return Headphones;
  }
};

const getAccent = (accent: 'purple' | 'cyan' | 'pink') => {
  switch (accent) {
    case 'cyan':
      return {
        icon: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
        hover: 'hover:border-cyan-400/45',
      };
    case 'pink':
      return {
        icon: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
        hover: 'hover:border-pink-400/45',
      };
    case 'purple':
    default:
      return {
        icon: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
        hover: 'hover:border-purple-400/45',
      };
  }
};

export const CompactServicesSection: React.FC<CompactServicesSectionProps> = ({
  onOpenDetails,
}) => {
  return (
    <section id="services" className="relative py-7 sm:py-9">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              Усі напрямки Song4U
            </h2>
            <p className="text-xs sm:text-sm text-studio-gray-text mt-0.5">
              Натисни на будь-яку картку, щоб переглянути деталі та умови
            </p>
          </div>
          <span className="text-xs text-studio-gray-muted">
            Ігри · Музика · Сайти · AI
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICES_DATA.map((service) => {
            const Icon = getIcon(service.iconName);
            const accent = getAccent(service.accentColor);

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onOpenDetails(service)}
                className={`group text-left p-3.5 sm:p-4 rounded-2xl bg-[#090C1B]/90 border border-white/10 ${accent.hover} transition-all duration-200 active:scale-[0.98] flex flex-col justify-between shadow-card-glow`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center ${accent.icon}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-studio-gray-muted group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-cyan-200 transition-colors mb-1">
                    {service.shortTitle}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-studio-gray-text leading-snug line-clamp-2">
                    {service.shortDescription}
                  </p>
                </div>

                <span className="mt-3 text-[11px] font-medium text-studio-gray-muted">
                  {service.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
