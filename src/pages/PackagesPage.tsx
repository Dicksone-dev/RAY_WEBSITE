import React from 'react';
import { Check } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { PackageIcon } from '../components/Icons';

export const PackagesPage: React.FC = () => {
  const { packages, navigate } = useAgency();

  return (
    <>
      {/* Page Header */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Advertising Packages
          </p>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold tracking-tight text-pure-white text-balance">
            Structured Campaign Packages
          </h1>
          <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
            Select a package category below and request a tailored quote. All pricing and
            deliverable tiers are managed directly via the RAYMOND ADS Admin Dashboard.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg) => {
            if (pkg.featured) {
              return (
                <article
                  key={pkg.id}
                  className="bg-deep-black text-pure-white border border-metallic-gold rounded p-7 flex flex-col justify-between gap-6 h-full md:col-span-2 lg:col-span-2"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                        {pkg.tag}
                      </span>
                      <PackageIcon
                        iconKey={pkg.iconKey}
                        className="w-5 h-5 text-metallic-gold shrink-0"
                      />
                    </div>
                    <h2 className="font-headline text-2xl md:text-3xl font-semibold text-pure-white">
                      {pkg.title}
                    </h2>
                    <div className="py-3 border-y border-dark-outline-variant">
                      <span className="text-xl font-semibold text-champagne-gold tabular-nums">
                        {pkg.pricing}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-dark-on-surface-variant">
                      {pkg.deliverables.map((del) => (
                        <p key={del} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-metallic-gold shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{del}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/contact', 'Business and Brand Advertising')}
                    className="w-full sm:w-auto self-start inline-flex items-center justify-center bg-metallic-gold text-deep-black px-8 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors cursor-pointer"
                  >
                    Request a Quote
                  </button>
                </article>
              );
            }

            return (
              <article
                key={pkg.id}
                className="bg-light-surface border border-light-outline-variant rounded p-7 flex flex-col justify-between gap-6 h-full hover:border-metallic-gold transition-colors"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
                      {pkg.tag}
                    </span>
                    <PackageIcon
                      iconKey={pkg.iconKey}
                      className="w-5 h-5 text-light-secondary shrink-0"
                    />
                  </div>
                  <h2 className="font-headline text-lg font-semibold text-light-on-surface">
                    {pkg.title}
                  </h2>
                  <div className="py-3 border-y border-light-outline-variant">
                    <span className="text-xl font-semibold text-light-on-surface tabular-nums">
                      {pkg.pricing}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5 text-sm text-light-on-surface-variant">
                    {pkg.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact', pkg.title)}
                  className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary px-5 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Request a Quote
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};
