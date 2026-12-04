import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { STITCH_IMAGES } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

export const AboutPage: React.FC = () => {
  const { navigate, siteContent } = useAgency();

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-24 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
              About RAYMOND ADS
            </p>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold tracking-tight text-pure-white text-balance">
              {siteContent.brandSlogan}
            </h1>
            <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose text-pretty">
              RAYMOND ADS is a digital advertising agency dedicated to connecting businesses, brands,
              and creators with high-intent audiences through multi-platform promotion, strategic
              media placement, and AI commercial video production.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ResilientImage
              src={STITCH_IMAGES.aboutStudio}
              alt="RAYMOND ADS editorial studio environment"
              className="w-full aspect-[4/3] object-cover rounded border border-dark-outline-variant"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-light-surface-low border border-light-outline-variant rounded p-8 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
              Our Mission
            </p>
            <h2 className="font-headline text-2xl md:text-3xl font-semibold text-light-on-surface">
              Purposeful Brand Visibility
            </h2>
            <p className="text-base leading-relaxed text-light-on-surface-variant text-pretty">
              To equip businesses, brands, and independent creators with structured digital
              advertising, reliable promotional channels, and compelling creative production that
              bridges the gap between great offerings and the audiences that matter.
            </p>
          </div>

          <div className="bg-light-surface-low border border-light-outline-variant rounded p-8 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
              Our Vision
            </p>
            <h2 className="font-headline text-2xl md:text-3xl font-semibold text-light-on-surface">
              An International Standard Plug
            </h2>
            <p className="text-base leading-relaxed text-light-on-surface-variant text-pretty">
              To stand as the premier digital advertising partner for ambitious brands across
              Nigeria and international markets—recognized for strategic clarity, creative
              discipline, and dependable campaign execution.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach to Advertising */}
      <section className="bg-light-surface-low py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Our Approach
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-light-on-surface">
              How We Build Campaigns
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t-2 border-metallic-gold pt-6 flex flex-col gap-3">
              <h3 className="font-body text-xl font-semibold text-light-on-surface">
                Audience Alignment
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                Every campaign begins by mapping where your target buyers spend their attention—from
                WhatsApp and Telegram communities to TikTok, Instagram, and YouTube.
              </p>
            </div>
            <div className="border-t-2 border-metallic-gold pt-6 flex flex-col gap-3">
              <h3 className="font-body text-xl font-semibold text-light-on-surface">
                Creative Precision
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                We pair clear messaging with modern AI commercial video production so your brand
                presents itself with authority from the very first impression.
              </p>
            </div>
            <div className="border-t-2 border-metallic-gold pt-6 flex flex-col gap-3">
              <h3 className="font-body text-xl font-semibold text-light-on-surface">
                Direct Execution
              </h3>
              <p className="text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                Responsive, transparent coordination from initial enquiry to live placement, keeping
                your team informed at every milestone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="bg-light-surface py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-deep-black text-pure-white rounded border border-dark-outline-variant p-8 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[3/4] rounded border border-metallic-gold/40 bg-dark-surface-container overflow-hidden">
                <ResilientImage
                  src={siteContent.founderPortraitUrl}
                  alt={`${siteContent.founderName} — ${siteContent.founderRole}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7 flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                Leadership
              </p>
              <h2 className="font-headline text-2xl md:text-4xl font-bold text-pure-white">
                {siteContent.founderName}
              </h2>
              <p className="text-lg font-semibold text-champagne-gold">
                {siteContent.founderRole}
              </p>
              <p className="text-base leading-relaxed text-dark-on-surface-variant text-pretty">
                {siteContent.founderStatement}
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 bg-metallic-gold text-deep-black px-6 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors cursor-pointer"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
