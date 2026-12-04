import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useAgency } from '../../context/AgencyContext';
import { GENERATED_IMAGES } from '../../data/seedData';
import { MarketplaceItem, MarketplaceStatus } from '../../types';

export const MarketplaceManagementPage: React.FC = () => {
  const { marketplace, addMarketplaceItem, updateMarketplaceItem, deleteMarketplaceItem } =
    useAgency();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Listings');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MarketplaceItem | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Social Accounts');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState<MarketplaceStatus>('Available');
  const [description, setDescription] = useState('');
  const [specsText, setSpecsText] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return marketplace.filter((item) => {
      const sMatch = statusFilter === 'All Listings' || item.status === statusFilter;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q);
      return sMatch && qMatch;
    });
  }, [marketplace, search, statusFilter]);

  const openAdd = () => {
    setEditingItem(null);
    setTitle('');
    setCategory('Social Accounts');
    setPrice('₦250,000');
    setStatus('Available');
    setDescription('');
    setSpecsText('Organic Audience\nOriginal Email Included\nGuided Handover');
    setModalOpen(true);
  };

  const openEdit = (item: MarketplaceItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setPrice(item.price);
    setStatus(item.status);
    setDescription(item.description);
    setSpecsText(item.specs.join('\n'));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const specs = specsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingItem) {
      updateMarketplaceItem(editingItem.id, {
        title: title.trim(),
        category: category.trim(),
        price: price.trim() || '₦0',
        status,
        description: description.trim() || editingItem.description,
        specs,
      });
    } else {
      addMarketplaceItem({
        title: title.trim(),
        category: category.trim() || 'Digital Assets',
        price: price.trim() || 'Custom Price',
        status,
        description:
          description.trim() || 'Verified digital property managed directly by RAYMOND ADS.',
        specs: specs.length > 0 ? specs : ['Verified Asset', 'Secure Transfer'],
        imageUrl: GENERATED_IMAGES.marketplaceFlatlay,
      });
    }
    setModalOpen(false);
  };

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Inventory
          </p>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface">
            Digital Marketplace Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Product</span>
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
            placeholder="Search marketplace products..."
            className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm pl-10 pr-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
          />
        </div>
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-light-surface-low border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
        >
          <option>All Listings</option>
          <option>Available</option>
          <option>Reserved</option>
          <option>Draft</option>
        </select>
      </div>

      {/* Product Management Table */}
      <div className="w-full overflow-x-auto bg-light-surface border border-light-outline-variant rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-low border-b border-light-outline-variant">
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Product Title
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
                Price
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Status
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
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-light-surface-low">
                <td className="px-5 py-4 text-sm font-medium text-light-on-surface">
                  {item.title}
                </td>
                <td className="px-5 py-4 text-sm text-light-on-surface-variant">
                  {item.category}
                </td>
                <td className="px-5 py-4 text-sm text-light-on-surface tabular-nums">
                  {item.price}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${
                      item.status === 'Available'
                        ? 'bg-gold-container text-on-gold-container'
                        : 'bg-light-surface-container text-light-on-surface'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMarketplaceItem(item.id)}
                    className="text-xs font-semibold text-light-error hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-deep-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 bg-deep-black text-pure-white flex items-center justify-between">
              <h3 className="font-headline text-lg font-semibold">
                {editingItem ? 'Edit Marketplace Listing' : 'Add Marketplace Product'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-pure-white hover:text-metallic-gold cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Product Title</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider">Category</span>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider">Price</span>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Status</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as MarketplaceStatus)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                >
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Draft">Draft</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Description</span>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Specifications (one per line)
                </span>
                <textarea
                  rows={3}
                  value={specsText}
                  onChange={(e) => setSpecsText(e.target.value)}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-light-outline-variant rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-light-primary text-light-on-primary rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Save Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
