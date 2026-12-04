import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  EnquiryItem,
  EnquiryStatus,
  MarketplaceItem,
  PackageItem,
  RoutePath,
  ServiceItem,
  SiteContent,
} from '../types';
import {
  INITIAL_ENQUIRIES,
  INITIAL_MARKETPLACE,
  INITIAL_PACKAGES,
  INITIAL_SERVICES,
  INITIAL_SITE_CONTENT,
} from '../data/seedData';

const STORAGE_KEY = 'raymond_ads_app_state_v1';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/packages',
  '/ai-video',
  '/marketplace',
  '/faq',
  '/contact',
  '/admin/login',
  '/admin',
  '/admin/services',
  '/admin/marketplace',
  '/admin/enquiries',
  '/admin/content',
];

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (VALID_ROUTES.includes(raw as RoutePath)) {
    return raw as RoutePath;
  }
  return '/';
}

interface StoredState {
  services: ServiceItem[];
  packages: PackageItem[];
  marketplace: MarketplaceItem[];
  enquiries: EnquiryItem[];
  siteContent: SiteContent;
  isAdminAuthenticated: boolean;
}

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      return {
        services: parsed.services ?? INITIAL_SERVICES,
        packages: parsed.packages ?? INITIAL_PACKAGES,
        marketplace: parsed.marketplace ?? INITIAL_MARKETPLACE,
        enquiries: parsed.enquiries ?? INITIAL_ENQUIRIES,
        siteContent: parsed.siteContent ?? INITIAL_SITE_CONTENT,
        isAdminAuthenticated: Boolean(parsed.isAdminAuthenticated),
      };
    }
  } catch {
    // Ignore malformed storage and fall back to seed data
  }
  return {
    services: INITIAL_SERVICES,
    packages: INITIAL_PACKAGES,
    marketplace: INITIAL_MARKETPLACE,
    enquiries: INITIAL_ENQUIRIES,
    siteContent: INITIAL_SITE_CONTENT,
    isAdminAuthenticated: false,
  };
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface AgencyContextValue {
  route: RoutePath;
  navigate: (path: RoutePath, prefillService?: string) => void;
  prefillService: string;
  setPrefillService: (value: string) => void;
  prefillMessage: string;
  setPrefillMessage: (value: string) => void;
  services: ServiceItem[];
  packages: PackageItem[];
  marketplace: MarketplaceItem[];
  enquiries: EnquiryItem[];
  siteContent: SiteContent;
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;
  addService: (item: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, patch: Partial<ServiceItem>) => void;
  toggleServiceVisibility: (id: string) => void;
  updatePackage: (id: string, patch: Partial<PackageItem>) => void;
  addMarketplaceItem: (item: Omit<MarketplaceItem, 'id'>) => void;
  updateMarketplaceItem: (id: string, patch: Partial<MarketplaceItem>) => void;
  deleteMarketplaceItem: (id: string) => void;
  submitEnquiry: (
    payload: Omit<EnquiryItem, 'id' | 'status' | 'createdAt'>
  ) => EnquiryItem;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  updateEnquiryNote: (id: string, adminNote: string) => void;
  deleteEnquiry: (id: string) => void;
  updateSiteContent: (patch: Partial<SiteContent>) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
}

const AgencyContext = createContext<AgencyContextValue | null>(null);

export const AgencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [prefillService, setPrefillService] = useState<string>('');
  const [prefillMessage, setPrefillMessage] = useState<string>('');
  const [state, setState] = useState<StoredState>(() => loadInitialState());
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  };

  const dismissToast = () => setToast(null);

  const navigate = (path: RoutePath, serviceName?: string) => {
    if (serviceName) {
      setPrefillService(serviceName);
    }
    if (window.location.hash !== `#${path}`) {
      window.location.hash = path;
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const loginAdmin = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      return { ok: false, error: 'Please enter both admin email and password.' };
    }
    if (
      (cleanEmail === 'raymondads7@gmail.com' || cleanEmail === 'admin@raymondads.com') &&
      password.trim().length >= 4
    ) {
      setState((prev) => ({ ...prev, isAdminAuthenticated: true }));
      showToast('Signed in to RAYMOND ADS Admin Suite.');
      navigate('/admin');
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid credentials. Use raymondads7@gmail.com with any 4+ character demo password.',
    };
  };

  const logoutAdmin = () => {
    setState((prev) => ({ ...prev, isAdminAuthenticated: false }));
    showToast('Signed out of Admin Suite.', 'info');
    navigate('/admin/login');
  };

  const addService = (item: Omit<ServiceItem, 'id'>) => {
    const newItem: ServiceItem = { ...item, id: `srv-${Date.now()}` };
    setState((prev) => ({ ...prev, services: [newItem, ...prev.services] }));
    showToast(`Added "${item.title}" to Services catalog.`);
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
    showToast('Service details updated.');
  };

  const toggleServiceVisibility = (id: string) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === id
          ? { ...s, visibility: s.visibility === 'Published' ? 'Archived' : 'Published' }
          : s
      ),
    }));
    showToast('Service visibility updated.');
  };

  const updatePackage = (id: string, patch: Partial<PackageItem>) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    showToast('Package updated.');
  };

  const addMarketplaceItem = (item: Omit<MarketplaceItem, 'id'>) => {
    const newItem: MarketplaceItem = { ...item, id: `mkt-${Date.now()}` };
    setState((prev) => ({ ...prev, marketplace: [newItem, ...prev.marketplace] }));
    showToast(`Added "${item.title}" to Digital Marketplace.`);
  };

  const updateMarketplaceItem = (id: string, patch: Partial<MarketplaceItem>) => {
    setState((prev) => ({
      ...prev,
      marketplace: prev.marketplace.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
    showToast('Marketplace listing updated.');
  };

  const deleteMarketplaceItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      marketplace: prev.marketplace.filter((m) => m.id !== id),
    }));
    showToast('Listing removed from Marketplace.', 'info');
  };

  const submitEnquiry = (payload: Omit<EnquiryItem, 'id' | 'status' | 'createdAt'>) => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const created: EnquiryItem = {
      ...payload,
      id: `enq-${Date.now()}`,
      status: 'New',
      createdAt: formatted,
    };
    setState((prev) => ({ ...prev, enquiries: [created, ...prev.enquiries] }));
    showToast('Enquiry submitted! Our advertising desk will respond shortly.');
    return created;
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    showToast(`Enquiry marked as ${status}.`);
  };

  const updateEnquiryNote = (id: string, adminNote: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, adminNote } : e)),
    }));
    showToast('Response note saved.');
  };

  const deleteEnquiry = (id: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
    showToast('Enquiry deleted.', 'info');
  };

  const updateSiteContent = (patch: Partial<SiteContent>) => {
    setState((prev) => ({
      ...prev,
      siteContent: { ...prev.siteContent, ...patch },
    }));
    showToast('Website content published live.');
  };

  return (
    <AgencyContext.Provider
      value={{
        route,
        navigate,
        prefillService,
        setPrefillService,
        prefillMessage,
        setPrefillMessage,
        services: state.services,
        packages: state.packages,
        marketplace: state.marketplace,
        enquiries: state.enquiries,
        siteContent: state.siteContent,
        isAdminAuthenticated: state.isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        addService,
        updateService,
        toggleServiceVisibility,
        updatePackage,
        addMarketplaceItem,
        updateMarketplaceItem,
        deleteMarketplaceItem,
        submitEnquiry,
        updateEnquiryStatus,
        updateEnquiryNote,
        deleteEnquiry,
        updateSiteContent,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AgencyContext.Provider>
  );
};

export function useAgency() {
  const ctx = useContext(AgencyContext);
  if (!ctx) {
    throw new Error('useAgency must be used within AgencyProvider');
  }
  return ctx;
}
