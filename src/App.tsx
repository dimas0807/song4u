import { useState } from 'react';
import { Header } from './components/layout/Header';
import { MobileMenu } from './components/layout/MobileMenu';
import { MobileStickyCTA } from './components/layout/MobileStickyCTA';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/hero/Hero';
import { ServicesList } from './components/services/ServicesList';
import { ServiceDetailModal } from './components/services/ServiceDetailModal';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { AboutSection } from './components/about/AboutSection';
import { OwnProjectsSection } from './components/projects/OwnProjectsSection';
import { ProcessSection } from './components/process/ProcessSection';
import { PersonalContactSection } from './components/contact/PersonalContactSection';
import { FinalCTASection } from './components/cta/FinalCTASection';
import { SERVICES_DATA } from './data/servicesData';
import type { ServiceId, ServiceItem } from './types';
import { scrollToSection } from './utils/helpers';
import { MUSIC_ORDER_MODULE_ENABLED } from './config/features';

export function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleSelectServiceById = (id: ServiceId) => {
    if (id === 'music' && !MUSIC_ORDER_MODULE_ENABLED) {
      scrollToSection('services');
      return;
    }
    const service = SERVICES_DATA.find((s) => s.id === id);
    if (service && (service.id !== 'music' || MUSIC_ORDER_MODULE_ENABLED)) {
      setSelectedService(service);
    } else {
      scrollToSection('services');
    }
  };

  const handleOpenServiceDetails = (service: ServiceItem) => {
    if (service.id === 'music' && !MUSIC_ORDER_MODULE_ENABLED) {
      scrollToSection('services');
      return;
    }
    setSelectedService(service);
  };

  return (
    <div className="min-h-screen bg-[#05060D] text-white flex flex-col selection:bg-purple-600 selection:text-white font-sans antialiased">
      
      {/* 1. Header Navigation (Головна, Послуги, Про нас, Контакти) */}
      <Header
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* 2. Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onSelectService={handleSelectServiceById}
      />

      {/* 3. Main Page Flow */}
      <main className="flex-1">
        {/* 1) Hero & Quick Categories */}
        <Hero onSelectService={handleSelectServiceById} />

        {/* 2) Services Section ("Що ми створюємо" - 6 active directions) */}
        <ServicesList onOpenDetails={handleOpenServiceDetails} />

        {/* 3) Experience & Numbers ("Досвід, який уже за нами" - 1000+ works) */}
        <ExperienceSection />

        {/* 4) About Song4U ("Ми молода студія. І це наша перевага") */}
        <AboutSection />

        {/* 5) Own Digital Projects ("Ми створюємо не тільки для клієнтів") */}
        <OwnProjectsSection />

        {/* 6) Process ("Як ми працюємо" - 4 steps) */}
        <ProcessSection />

        {/* 7) Personal Contact ("Є питання або цікава ідея? Особистий зв'язок") */}
        <PersonalContactSection />

        {/* 8) Final CTA ("Маєте ідею? Давайте знайдемо рішення") */}
        <FinalCTASection />
      </main>

      {/* 4. Footer */}
      <Footer onSelectService={handleSelectServiceById} />

      {/* 5. Mobile Sticky Telegram CTA Button */}
      <MobileStickyCTA />

      {/* 6. Service Deep-Dive Modal (Strictly disabled for music when MUSIC_ORDER_MODULE_ENABLED is false) */}
      {selectedService && (selectedService.id !== 'music' || MUSIC_ORDER_MODULE_ENABLED) && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

    </div>
  );
}

export default App;
