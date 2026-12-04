import React from 'react';
import { X } from 'lucide-react';
import { AgencyProvider, useAgency } from './context/AgencyContext';
import { PublicLayout } from './components/PublicLayout';
import { AdminLayout } from './components/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { AIVideoPage } from './pages/AIVideoPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { ServicesPricingPage } from './pages/admin/ServicesPricingPage';
import { MarketplaceManagementPage } from './pages/admin/MarketplaceManagementPage';
import { CustomerEnquiriesPage } from './pages/admin/CustomerEnquiriesPage';
import { WebsiteContentPage } from './pages/admin/WebsiteContentPage';

const AppRouter: React.FC = () => {
  const { route, isAdminAuthenticated, toast, dismissToast } = useAgency();

  const renderPage = () => {
    if (route === '/admin/login') {
      return <AdminLoginPage />;
    }

    if (route.startsWith('/admin')) {
      if (!isAdminAuthenticated) {
        return <AdminLoginPage />;
      }
      return (
        <AdminLayout>
          {route === '/admin' && <AdminOverviewPage />}
          {route === '/admin/services' && <ServicesPricingPage />}
          {route === '/admin/marketplace' && <MarketplaceManagementPage />}
          {route === '/admin/enquiries' && <CustomerEnquiriesPage />}
          {route === '/admin/content' && <WebsiteContentPage />}
        </AdminLayout>
      );
    }

    return (
      <PublicLayout>
        {route === '/' && <HomePage />}
        {route === '/about' && <AboutPage />}
        {route === '/services' && <ServicesPage />}
        {route === '/packages' && <PackagesPage />}
        {route === '/ai-video' && <AIVideoPage />}
        {route === '/marketplace' && <MarketplacePage />}
        {route === '/faq' && <FaqPage />}
        {route === '/contact' && <ContactPage />}
      </PublicLayout>
    );
  };

  return (
    <>
      {renderPage()}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] max-w-sm bg-deep-black text-pure-white border border-metallic-gold rounded px-4 py-3 shadow-lg flex items-center justify-between gap-4"
        >
          <span className="text-xs font-medium text-champagne-gold">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <AgencyProvider>
      <AppRouter />
    </AgencyProvider>
  );
}
