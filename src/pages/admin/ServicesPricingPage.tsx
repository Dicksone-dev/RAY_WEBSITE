import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useAgency } from '../../context/AgencyContext';
import { PackageItem, ServiceCategory, ServiceItem } from '../../types';

const CATEGORIES: ServiceCategory[] = [
  'Messaging Promotion',
  'Social Media',
  'Creative Production',
  'Brand Advertising',
  'Marketplace',
];

export const ServicesPricingPage: React.FC = () => {
  const {
    services,
    packages,
    addService,
    updateService,
    toggleServiceVisibility,
    updatePackage,
  } = useAgency();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<ServiceCategory>('Messaging Promotion');
  const [formPricing, setFormPricing] = useState('');
  const [formDesc, setFormDesc] = useState('');

  const [editingPkg, setEditingPkg] = useState<PackageItem | null>(null);
  const [pkgPrice, setPkgPrice] = useState('');
  const [pkgDeliverables, setPkgDeliverables] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((s) => {
      const catMatch = categoryFilter === 'All Categories' || s.category === categoryFilter;
      const qMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.pricing.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [services, search, categoryFilter]);

  const openAddModal = () => {
    setFormTitle('');
    setFormCategory('Messaging Promotion');
    setFormPricing('From ₦30,000 / Campaign');
    setFormDesc('');
    setIsAddOpen(true);
  };

  const openEditModal = (srv: ServiceItem) => {
    setFormTitle(srv.title);
    setFormCategory(srv.category);
    setFormPricing(srv.pricing);
    setFormDesc(srv.description);
    setEditingService(srv);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingService) {
      updateService(editingService.id, {
        title: formTitle.trim(),
        category: formCategory,
        pricing: formPricing.trim() || 'Custom Quote',
        description: formDesc.trim() || editingService.description,
      });
      setEditingService(null);
    } else {
      addService({
        title: formTitle.trim(),
        category: formCategory,
        pricing: formPricing.trim() || 'Custom Quote',
        description:
          formDesc.trim() ||
          'Strategic promotional campaign placement tailored to your target audience.',
        visibility: 'Published',
        iconKey: 'briefcase',
        learnMoreRoute: '/packages',
      });
      setIsAddOpen(false);
    }
  };

  const openPkgEdit = (pkg: PackageItem) => {
    setEditingPkg(pkg);
    setPkgPrice(pkg.pricing);
    setPkgDeliverables(pkg.deliverables.join('\n'));
  };

  const handleSavePkg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    updatePackage(editingPkg.id, {
      pricing: pkgPrice.trim() || editingPkg.pricing,
      deliverables: pkgDeliverables
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    });
    setEditingPkg(null);
  };

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Catalog &amp; Packages
          </p>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface">
            Services &amp; Pricing Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Service / Package</span>
        </button>
      </header>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-outline pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services or packages..."
            className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm pl-10 pr-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-light-surface-low border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
        >
          <option>All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Services Management Table */}
      <div className="w-full overflow-x-auto bg-light-surface border border-light-outline-variant rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-low border-b border-light-outline-variant">
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Service / Package
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Pricing
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Visibility
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant text-right"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            {filtered.map((srv) => (
              <tr key={srv.id} className="hover:bg-light-surface-low">
                <td className="px-5 py-4 text-sm font-medium text-light-on-surface">{srv.title}</td>
                <td className="px-5 py-4 text-sm text-light-on-surface-variant">{srv.category}</td>
                <td className="px-5 py-4 text-sm text-light-on-surface tabular-nums">
                  {srv.pricing}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${
                      srv.visibility === 'Published'
                        ? 'bg-gold-container text-on-gold-container'
                        : 'bg-light-surface-container text-light-on-surface-variant'
                    }`}
                  >
                    {srv.visibility}
                  </span>
                </td>
                <td className="px-5 py-4 text-right space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEditModal(srv)}
                    className="text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleServiceVisibility(srv.id)}
                    className={`text-xs font-semibold hover:underline cursor-pointer ${
                      srv.visibility === 'Published' ? 'text-light-error' : 'text-success'
                    }`}
                  >
                    {srv.visibility === 'Published' ? 'Archive' : 'Publish'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Advertising Packages Pricing Section */}
      <section className="flex flex-col gap-4 pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Package Tiers
          </p>
          <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
            Advertising Packages Pricing
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-light-surface-low border border-light-outline-variant rounded p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
                  {pkg.tag}
                </p>
                <h3 className="font-headline text-lg font-semibold text-light-on-surface mt-1">
                  {pkg.title}
                </h3>
                <p className="text-sm font-semibold text-light-on-surface tabular-nums mt-2">
                  {pkg.pricing}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openPkgEdit(pkg)}
                className="self-start text-xs font-semibold uppercase tracking-wider text-light-secondary hover:underline cursor-pointer"
              >
                Edit Pricing &amp; Deliverables
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Add / Edit Service Modal */}
      {(isAddOpen || editingService) && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-deep-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 bg-deep-black text-pure-white flex items-center justify-between">
              <h3 className="font-headline text-lg font-semibold">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddOpen(false);
                  setEditingService(null);
                }}
                className="text-pure-white hover:text-metallic-gold cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveService} className="p-6 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Service Title</span>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Category</span>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as ServiceCategory)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Pricing Display
                </span>
                <input
                  type="text"
                  value={formPricing}
                  onChange={(e) => setFormPricing(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Description</span>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddOpen(false);
                    setEditingService(null);
                  }}
                  className="px-4 py-2 border border-light-outline-variant rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-light-primary text-light-on-primary rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Package Modal */}
      {editingPkg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-deep-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 bg-deep-black text-pure-white flex items-center justify-between">
              <h3 className="font-headline text-lg font-semibold">{editingPkg.title}</h3>
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="text-pure-white hover:text-metallic-gold cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSavePkg} className="p-6 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Package Price</span>
                <input
                  type="text"
                  value={pkgPrice}
                  onChange={(e) => setPkgPrice(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Deliverables (one per line)
                </span>
                <textarea
                  rows={4}
                  value={pkgDeliverables}
                  onChange={(e) => setPkgDeliverables(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPkg(null)}
                  className="px-4 py-2 border border-light-outline-variant rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-light-primary text-light-on-primary rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Update Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
