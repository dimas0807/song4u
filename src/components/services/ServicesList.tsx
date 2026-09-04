import React from 'react';
import { Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import { ServiceCard } from './ServiceCard';
import type { ServiceItem } from '../../types';
import { MUSIC_ORDER_MODULE_ENABLED } from '../../config/features';

interface ServicesListProps {
  onOpenDetails: (service: ServiceItem) => void;
}

export const ServicesList: React.FC<ServicesListProps> = ({ onOpenDetails }) => {
  const activeServices = SERVICES_DATA.filter(
    (service) => service.id !== 'music' || MUSIC_ORDER_MODULE_ENABLED
  );

  return (
    <section id="services" className="relative py-20 lg:py-28 overflow-hidden">
      
      {/* Glow elements */}
      <div className="absolute top-1/3 left-0 w-96 h-96 ambient-glow-purple rounded-full pointer-events-none gpu-layer" />
      <div className="absolute bottom-10 right-0 w-96 h-96 ambient-glow-cyan rounded-full pointer-events-none gpu-layer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>НАШІ НАПРЯМКИ</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Що ми створюємо
          </h2>

          <p className="text-base sm:text-lg text-studio-gray-text leading-relaxed">
            Повний спектр креативних та digital-рішень для ваших ідей. Оберіть напрямок, щоб дізнатися деталі або замовити проєкт.
          </p>
        </div>

        {/* Services Grid (6 active items when music is disabled, forming a balanced 3x2 grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {activeServices.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onOpenDetails={onOpenDetails} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};
