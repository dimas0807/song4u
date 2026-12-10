import { useState } from 'react';
import { TopBar } from './components/hub/TopBar';
import { ProfileBanner } from './components/hub/ProfileBanner';
import { QuickOrdersSection } from './components/hub/QuickOrdersSection';
import { PortfolioHubSection } from './components/hub/PortfolioHubSection';
import { CompactServicesSection } from './components/hub/CompactServicesSection';
import { CompactFooter } from './components/hub/CompactFooter';
import { OrderModal } from './components/hub/OrderModal';
import { MobileStickyCTA } from './components/layout/MobileStickyCTA';
import { ServiceDetailModal } from './components/services/ServiceDetailModal';
import type { QuickOrderItem, ServiceItem } from './types';
import { scrollToSection } from './utils/helpers';

export function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [selectedOrder, setSelectedOrder] = useState<QuickOrderItem | null>(
    null
  );
  const [highlightDonate, setHighlightDonate] = useState(false);

  const handleQuickDonate = () => {
    scrollToSection('donate');
    setHighlightDonate(true);
    window.setTimeout(() => setHighlightDonate(false), 1600);
  };

  return (
    <div className="min-h-screen bg-[#05060D] text-white flex flex-col selection:bg-purple-600 selection:text-white font-sans antialiased">
      {/* 1. Slim Sticky Top Bar (Logo, Nav, Quick Donate, Telegram) */}
      <TopBar onQuickDonate={handleQuickDonate} />

      {/* 2. Compact TikTok Bio Hub & Portfolio Flow */}
      <main className="flex-1">
        {/* Profile Header + Instant Top Donate Card */}
        <ProfileBanner highlightDonate={highlightDonate} />

        {/* Quick Orders (Музика в чергу 10 ₴, Голосове, Привітання, Підтримка) */}
        <QuickOrdersSection onSelectOrder={setSelectedOrder} />

        {/* Portfolio, My Sites & Official Links */}
        <PortfolioHubSection />

        {/* Compact Studio Directions (Ігри для TikTok, Музика, Сайти, Відео, AI...) */}
        <CompactServicesSection onOpenDetails={setSelectedService} />
      </main>

      {/* 3. Compact Contact & Subscribe Footer */}
      <CompactFooter onQuickDonate={handleQuickDonate} />

      {/* 4. Mobile Sticky Dual-Action Bar (Донат + Telegram) */}
      <MobileStickyCTA onQuickDonate={handleQuickDonate} />

      {/* 5. Quick Order Modal (Card Copy + Custom Details + Telegram Send) */}
      <OrderModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />

      {/* 6. Service Detail Modal */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}

export default App;
