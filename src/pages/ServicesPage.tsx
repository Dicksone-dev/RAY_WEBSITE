import React, { useState } from 'react';
import { useAgency } from '../context/AgencyContext';
import { ServiceIcon } from '../components/Icons';

const SERVICE_CATEGORIES = [
  'All Services',
  'Messaging Promotion',
  'Social Media',
  'Creative Production',
  'Brand Advertising',
  'Marketplace',
];

export const ServicesPage: React.FC = () => {
  const { services, navigate } = useAgency();
  const [selectedCategory, setSelectedCategory] = useState('All Services');

  const publishedServices = services.filter((s) => s.visibility === 'Published');
  const filtered =
    selectedCategory === 'All Services'
      ? publishedServices
      : publishedServices.filter((s) => s.category === selectedCategory);

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Our Services
          </p>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold tracking-tight text-pure-white text-balance">
            Full-Spectrum Digital Advertising
          </h1>
          <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
            Twelve specialized promotional, creative, and marketplace services engineered to connect
            your brand with the right audience.
          </p>
        </div>
      </section>

      {/* Category Filter Toolbar */}
      <section className="bg-light-surface border-b border-light-outline-variant py-5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {SERVICE_CATEGORIES.map((cat) => {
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
      </section>

      {/* Services Grid */}
      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((srv) => (
            <article
              key={srv.id}
              className="bg-light-surface border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-6 h-full hover:border-metallic-gold transition-colors duration-150"
            >
              <div className="flex flex-col gap-3">
                <header className="flex items-center justify-between gap-3">
                  <h2 className="font-body text-lg font-semibold text-light-on-surface">
                    {srv.title}
                  </h2>
                  <ServiceIcon
                    iconKey={srv.iconKey}
                    className="w-5 h-5 text-light-secondary shrink-0"
                  />
                </header>
                <p className="text-xs font-semibold uppercase tracking-wider text-light-secondary">
                  {srv.category} · <span className="tabular-nums">{srv.pricing}</span>
                </p>
                <p className="text-sm leading-relaxed text-light-on-surface-variant">
                  {srv.description}
                </p>
              </div>
              <footer className="flex items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => navigate(srv.learnMoreRoute)}
                  className="text-sm font-semibold text-light-on-surface hover:text-light-secondary underline underline-offset-4 cursor-pointer"
                >
                  Learn More
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact', srv.title)}
                  className="bg-light-primary text-light-on-primary px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Pricing
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
