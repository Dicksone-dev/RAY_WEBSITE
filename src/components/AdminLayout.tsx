import React, { useState } from 'react';
import {
  ExternalLink,
  FileEdit,
  Inbox,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Store,
  X,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { RoutePath } from '../types';

const ADMIN_NAV: { label: string; path: RoutePath; icon: React.FC<{ className?: string }> }[] = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard },
  { label: 'Services & Pricing', path: '/admin/services', icon: Megaphone },
  { label: 'Marketplace', path: '/admin/marketplace', icon: Store },
  { label: 'Enquiries', path: '/admin/enquiries', icon: Inbox },
  { label: 'Website Content', path: '/admin/content', icon: FileEdit },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, logoutAdmin, enquiries } = useAgency();
  const [mobileOpen, setMobileOpen] = useState(false);

  const newEnquiryCount = enquiries.filter((e) => e.status === 'New').length;

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface-low text-light-on-surface">
      {/* Dark Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 bg-deep-black text-pure-white flex-col justify-between min-h-screen border-r border-dark-outline-variant p-6">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 pb-5 border-b border-dark-outline-variant">
            <span className="w-8 h-8 rounded-sm border border-metallic-gold flex items-center justify-center bg-dark-surface-container">
              <span className="font-headline text-lg text-metallic-gold font-bold">R</span>
            </span>
            <div>
              <span className="font-headline text-base font-semibold text-pure-white tracking-wider block">
                RAYMOND ADS
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-metallic-gold">
                Admin Suite
              </span>
            </div>
          </div>

          <nav aria-label="Admin Navigation" className="flex flex-col gap-1.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = route === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-sm text-sm font-semibold transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-dark-surface-container text-champagne-gold border-l-2 border-metallic-gold'
                      : 'text-dark-on-surface-variant hover:text-pure-white hover:bg-dark-surface-container'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  {item.path === '/admin/enquiries' && newEnquiryCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[11px] rounded-sm bg-metallic-gold text-deep-black tabular-nums">
                      {newEnquiryCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-6 border-t border-dark-outline-variant">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 px-3.5 py-2 text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer text-left"
          >
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>View Public Site</span>
          </button>
          <button
            type="button"
            onClick={logoutAdmin}
            className="flex items-center gap-3 px-3.5 py-2 text-sm text-dark-on-surface-variant hover:text-pure-white cursor-pointer text-left"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Admin Header */}
      <header className="lg:hidden bg-deep-black text-pure-white px-6 py-4 flex items-center justify-between border-b border-dark-outline-variant">
        <span className="font-headline text-base font-semibold tracking-wider">
          RAYMOND ADS <span className="text-metallic-gold">ADMIN</span>
        </span>
        <button
          type="button"
          aria-label={mobileOpen ? 'Close admin menu' : 'Open admin menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="p-2 border border-dark-outline-variant rounded-sm cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden bg-deep-black text-pure-white px-6 py-4 border-b border-dark-outline-variant flex flex-col gap-3">
          {ADMIN_NAV.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleNav(item.path)}
              className={`text-left text-sm font-semibold py-1 cursor-pointer ${
                route === item.path ? 'text-champagne-gold' : 'text-pure-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-dark-outline-variant flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="text-xs uppercase tracking-wider text-dark-on-surface-variant cursor-pointer"
            >
              View Public Site
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="text-xs uppercase tracking-wider text-metallic-gold cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Clean White Workspace */}
      <main className="flex-1 bg-light-surface p-6 lg:p-10 flex flex-col gap-8">{children}</main>
    </div>
  );
};
