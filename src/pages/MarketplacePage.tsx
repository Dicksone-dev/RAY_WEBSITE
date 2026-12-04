import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Search, X } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { MarketplaceItem } from '../types';
import { ResilientImage } from '../components/ResilientImage';

export const MarketplacePage: React.FC = () => {
  const { marketplace, navigate, setPrefillMessage } = useAgency();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeItem, setActiveItem] = useState<MarketplaceItem | null>(null);

  const visibleListings = useMemo(
    () => marketplace.filter((item) => item.status !== 'Draft'),
    [marketplace]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(visibleListings.map((i) => i.category)));
    return ['All Categories', ...unique];
  }, [visibleListings]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleListings.filter((item) => {
      const catMatch =
        selectedCategory === 'All Categories' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [visibleListings, selectedCategory, searchQuery]);

  const handleEnquireItem = (item: MarketplaceItem) => {
    setActiveItem(null);
    setPrefillMessage(
      `I would like to enquire about purchasing "${item.title}" (${item.price}) from the Digital Marketplace.`
    );
    navigate('/contact', 'Digital Accounts Marketplace');
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Digital Marketplace
          </p>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold tracking-tight text-pure-white text-balance">
            Curated Digital Assets &amp; Accounts
          </h1>
          <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
            Search and filter available digital marketplace listings. All products and prices are
            managed directly through the RAYMOND ADS Admin Dashboard.
          </p>
        </div>
      </section>

      {/* Search & Filtering Bar */}
      <section className="bg-light-surface border-b border-light-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-outline pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search marketplace listings..."
              aria-label="Search marketplace listings"
              className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm pl-10 pr-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-light-surface border border-light-outline-variant rounded p-12 text-center flex flex-col items-center gap-4">
              <p className="font-headline text-xl font-semibold text-light-on-surface">
                No listings match your filter
              </p>
              <p className="text-sm text-light-on-surface-variant">
                Clear your search or choose another category to view available digital assets.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Categories');
                  setSearchQuery('');
                }}
                className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between h-full hover:border-metallic-gold transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-light-surface-container border-b border-light-outline-variant overflow-hidden relative">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.title}
                        darkFallback={false}
                        fallbackTitle={item.category}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-widest">
                        <span className="text-light-secondary">{item.category}</span>
                        <span
                          className={
                            item.status === 'Available'
                              ? 'text-success'
                              : 'text-warning'
                          }
                        >
                          {item.status}
                        </span>
                      </div>
                      <h2 className="font-body text-xl font-semibold text-light-on-surface">
                        {item.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-light-on-surface-variant">
                        {item.description}
                      </p>
                      <p className="text-lg font-semibold text-light-on-surface tabular-nums pt-1">
                        {item.price}
                      </p>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:text-light-secondary underline underline-offset-4 cursor-pointer"
                    >
                      View Details
                    </button>
                    <a
                      href={`https://wa.me/2347061896345?text=${encodeURIComponent(
                        `Hello RAYMOND ADS, I am interested in "${item.title}" listed at ${item.price}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-light-primary text-light-on-primary px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      Contact to Purchase
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Asset Details Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-deep-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl bg-light-surface border border-light-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 bg-deep-black text-pure-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                  {activeItem.category} · {activeItem.status}
                </p>
                <h3 className="font-headline text-lg font-semibold text-pure-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close asset details"
                onClick={() => setActiveItem(null)}
                className="w-9 h-9 rounded-sm border border-dark-outline-variant text-pure-white flex items-center justify-center hover:border-metallic-gold cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-light-on-surface-variant">
                {activeItem.description}
              </p>
              <div className="bg-light-surface-low border border-light-outline-variant rounded p-4 flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-light-secondary">
                  Verified Specifications
                </p>
                {activeItem.specs.map((spec) => (
                  <p key={spec} className="flex items-center gap-2 text-sm text-light-on-surface">
                    <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>{spec}</span>
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-light-outline-variant">
                <div>
                  <span className="text-xs uppercase tracking-wider text-light-on-surface-variant block">
                    Listing Price
                  </span>
                  <span className="font-headline text-2xl font-bold text-light-on-surface tabular-nums">
                    {activeItem.price}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleEnquireItem(activeItem)}
                    className="border border-light-primary text-light-primary px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-surface-low transition-colors cursor-pointer"
                  >
                    Enquire via Form
                  </button>
                  <a
                    href={`https://wa.me/2347061896345?text=${encodeURIComponent(
                      `Hello RAYMOND ADS, I want to purchase "${activeItem.title}" (${activeItem.price}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-metallic-gold text-deep-black px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
