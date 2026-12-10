import { useState } from 'react';
import { TopBar } from './components/hub/TopBar';
import { ProfileBanner } from './components/hub/ProfileBanner';
import { QuickOrdersSection } from './components/hub/QuickOrdersSection';
import { PortfolioHubSection } from './components/hub/PortfolioHubSection';
import { CompactFooter } from './components/hub/CompactFooter';
import { OrderModal } from './components/hub/OrderModal';
import { StudioMenuDrawer } from './components/hub/StudioMenuDrawer';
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
  const [isStudioMenuOpen, setIsStudioMenuOpen] = useState(false);
  const [highlightDonate, setHighlightDonate] = useState(false);

  const handleQuickDonate = () => {
    scrollToSection('donate');
    setHighlightDonate(true);
    window.setTimeout(() => setHighlightDonate(false), 1600);
  };

  return (
    <div className="min-h-screen bg-[#05060D] text-white flex flex-col selection:bg-purple-600 selection:text-white font-sans antialiased">
      {/* 1. Slim Sticky Top Bar (Logo, Donate, Telegram, Three-Dots Studio Menu) */}
      <TopBar
        onQuickDonate={handleQuickDonate}
        onOpenStudioMenu={() => setIsStudioMenuOpen(true)}
      />

      {/* 2. Compact Main Page Flow (Profile + Top Donate -> Quick Orders -> Portfolio & Links) */}
      <main className="flex-1">
        <ProfileBanner
          highlightDonate={highlightDonate}
          onOpenStudioMenu={() => setIsStudioMenuOpen(true)}
        />

        <QuickOrdersSection onSelectOrder={setSelectedOrder} />

        <PortfolioHubSection />
      </main>

      {/* 3. Compact Contact & Subscribe Footer */}
      <CompactFooter onQuickDonate={handleQuickDonate} />

      {/* 4. Mobile Sticky Dual-Action Bar (Донат + Telegram) */}
      <MobileStickyCTA onQuickDonate={handleQuickDonate} />

      {/* 5. Premium Song4U Studio Menu Drawer (opened via top-right ⋮ button) */}
      <StudioMenuDrawer
        isOpen={isStudioMenuOpen}
        onClose={() => setIsStudioMenuOpen(false)}
        onSelectService={(service) => setSelectedService(service)}
      />

      {/* 6. Quick Order / Advertising Modal */}
      <OrderModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />

      {/* 7. Premium Studio Direction Detail Modal */}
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
