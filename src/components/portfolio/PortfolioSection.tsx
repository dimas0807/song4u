import React, { useState } from 'react';
import { Sparkles, Music, Camera, Video, Scissors, Code, Smartphone, Bot, Layers } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../../data/portfolioData';
import { PortfolioCard } from './PortfolioCard';
import type { PortfolioItem, PortfolioCategory, AudioTrack } from '../../types';
import { AudioPlayerModal } from './AudioPlayerModal';
import { VideoModal } from './VideoModal';
import { LightboxModal } from './LightboxModal';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { X, Send } from 'lucide-react';
import { BRAND } from '../../data/brandInfo';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  
  // Modals state
  const [selectedAudioTrack, setSelectedAudioTrack] = useState<AudioTrack | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [selectedLightbox, setSelectedLightbox] = useState<PortfolioItem | null>(null);
  const [selectedBeforeAfter, setSelectedBeforeAfter] = useState<PortfolioItem | null>(null);

  const filterTabs: { id: PortfolioCategory; label: string; icon: React.ElementType }[] = [
    { id: 'all', label: 'Все', icon: Layers },
    { id: 'music', label: 'Музика', icon: Music },
    { id: 'photo', label: 'Фото', icon: Camera },
    { id: 'video', label: 'Відео', icon: Video },
    { id: 'montage', label: 'Монтаж', icon: Scissors },
    { id: 'websites', label: 'Сайти', icon: Code },
    { id: 'apps', label: 'Застосунки', icon: Smartphone },
    { id: 'ai', label: 'AI', icon: Bot },
  ];

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenItem = (item: PortfolioItem) => {
    switch (item.mediaType) {
      case 'audio':
        if (item.audioTrack) {
          setSelectedAudioTrack(item.audioTrack);
        }
        break;
      case 'video':
        setSelectedVideo(item);
        break;
      case 'before-after':
        setSelectedBeforeAfter(item);
        break;
      case 'image':
      case 'interactive-mockup':
      default:
        setSelectedLightbox(item);
        break;
    }
  };

  return (
    <section id="portfolio" className="relative py-20 lg:py-28 overflow-hidden bg-[#04060E]">
      
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-bold text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>ПОРТФОЛІО СТУДІЇ</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Наші роботи та концепції
          </h2>

          <p className="text-base sm:text-lg text-studio-gray-text leading-relaxed">
            Послухайте демо-треки, оцініть якість монтажу Before/After та перегляньте наші візуальні й digital-концепти.
          </p>
        </div>

        {/* Filter Categories Tabs (Horizontal scroll on mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none no-scrollbar">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-neon-purple scale-105'
                    : 'bg-white/[0.04] text-studio-gray-text hover:text-white hover:bg-white/[0.08] border border-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onOpen={handleOpenItem}
            />
          ))}
        </div>

      </div>

      {/* 1. Audio Player Modal */}
      {selectedAudioTrack && (
        <AudioPlayerModal
          track={selectedAudioTrack}
          onClose={() => setSelectedAudioTrack(null)}
        />
      )}

      {/* 2. Video Modal */}
      {selectedVideo && (
        <VideoModal
          isOpen={true}
          onClose={() => setSelectedVideo(null)}
          title={selectedVideo.title}
          videoUrl={selectedVideo.videoUrl}
          thumbnail={selectedVideo.thumbnail}
          description={selectedVideo.description}
          details={selectedVideo.details}
        />
      )}

      {/* 3. Lightbox Modal */}
      {selectedLightbox && (
        <LightboxModal
          isOpen={true}
          onClose={() => setSelectedLightbox(null)}
          title={selectedLightbox.title}
          categoryLabel={selectedLightbox.categoryLabel}
          badgeLabel={selectedLightbox.badgeLabel}
          description={selectedLightbox.description}
          details={selectedLightbox.details}
          gallery={selectedLightbox.gallery || [selectedLightbox.thumbnail]}
        />
      )}

      {/* 4. Before/After Modal for Montage */}
      {selectedBeforeAfter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-xl animate-fade-in"
            onClick={() => setSelectedBeforeAfter(null)}
          />
          <div className="relative w-full max-w-3xl bg-[#090C1A] border border-emerald-500/30 rounded-3xl p-6 shadow-2xl z-10 my-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h3 className="font-bold text-base text-white">{selectedBeforeAfter.title}</h3>
              <button
                onClick={() => setSelectedBeforeAfter(null)}
                className="p-1.5 rounded-xl bg-white/[0.05] text-studio-gray-text hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <BeforeAfterSlider
              beforeImage={selectedBeforeAfter.beforeMediaUrl || selectedBeforeAfter.thumbnail}
              afterImage={selectedBeforeAfter.afterMediaUrl || selectedBeforeAfter.thumbnail}
            />

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-studio-gray-text max-w-md">
                {selectedBeforeAfter.description}
              </p>
              <a
                href={BRAND.getTelegramLink('Привіт! Побачив Before/After монтаж у Song4U. Хочу замовити обробку моїх відео!')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-purple-600 shadow-glow-button"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Замовити монтаж →</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
