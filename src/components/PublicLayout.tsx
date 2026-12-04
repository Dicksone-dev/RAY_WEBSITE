import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { RoutePath } from '../types';

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Packages', path: '/packages' },
  { label: 'AI Video', path: '/ai-video' },
  { label: 'Marketplace', path: '/marketplace' },
  { label: 'Contact', path: '/contact' },
];

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate } = useAgency();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Navigation Shell */}
      <header className="sticky top-0 z-50 bg-deep-black/95 backdrop-blur-md border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 shrink-0 group text-left cursor-pointer"
          >
            <span className="w-8 h-8 rounded-sm border border-metallic-gold flex items-center justify-center bg-dark-surface-container">
              <span className="font-headline text-lg text-metallic-gold font-bold">R</span>
            </span>
            <span className="font-headline text-lg font-semibold text-pure-white tracking-wider whitespace-nowrap">
              RAYMOND ADS
            </span>
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = route === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`text-xs font-semibold uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 ${
                    active
                      ? 'text-champagne-gold border-b border-metallic-gold'
                      : 'text-dark-on-surface-variant hover:text-pure-white border-b border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-metallic-gold text-deep-black px-5 py-2.5 rounded-sm font-body text-xs font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close mobile menu' : 'Open mobile menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-dark-outline-variant text-pure-white hover:border-metallic-gold transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-deep-black border-t border-dark-outline-variant px-6 py-6">
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => {
                const active = route === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className={`text-left text-sm font-semibold uppercase tracking-wider py-1 cursor-pointer ${
                      active ? 'text-champagne-gold' : 'text-pure-white hover:text-champagne-gold'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('/contact')}
                className="mt-2 inline-flex items-center justify-center bg-metallic-gold text-deep-black px-5 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer Shell */}
      <footer className="bg-deep-black text-pure-white border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-headline text-xl font-semibold text-pure-white tracking-wider">
              RAYMOND ADS
            </span>
            <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
              THE BIGGEST ADVERTISING AGENCY PLUG.
            </p>
            <p className="text-sm text-dark-on-surface-variant">Ibadan, Oyo State, Nigeria.</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
              Agency
            </span>
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('/about')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNav('/services')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              Our Services
            </button>
            <button
              type="button"
              onClick={() => handleNav('/packages')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              Advertising Packages
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
              Solutions
            </span>
            <button
              type="button"
              onClick={() => handleNav('/ai-video')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              AI Video Production
            </button>
            <button
              type="button"
              onClick={() => handleNav('/marketplace')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              Digital Marketplace
            </button>
            <button
              type="button"
              onClick={() => handleNav('/faq')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => handleNav('/admin/login')}
              className="text-left text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer"
            >
              Admin Portal
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
              Contact
            </span>
            <a
              href="tel:+2347061896345"
              className="text-sm text-dark-on-surface-variant hover:text-pure-white tabular-nums"
            >
              +234 706 189 6345
            </a>
            <a
              href="mailto:raymondads7@gmail.com"
              className="text-sm text-dark-on-surface-variant hover:text-pure-white"
            >
              raymondads7@gmail.com
            </a>
            <a
              href="https://wa.me/2347061896345"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-metallic-gold hover:text-champagne-gold"
            >
              WhatsApp Direct
            </a>
            <p className="text-sm text-dark-on-surface-variant">
              IG / FB: Raymond ads · TG: Raymondads
            </p>
          </div>
        </div>
        <div className="border-t border-dark-outline-variant py-6 px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-dark-on-surface-variant">
            © 2026 RAYMOND ADS. All rights reserved.
          </p>
          <p className="text-xs font-medium text-dark-on-surface-variant">
            https://raymondads.com
          </p>
        </div>
      </footer>
    </div>
  );
};
