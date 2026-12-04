import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Eye,
  MousePointerClick,
  Network,
  Play,
  Plus,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { STITCH_IMAGES } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceIcon } from '../components/Icons';

export const HomePage: React.FC = () => {
  const { navigate, services, siteContent } = useAgency();
  const [showreelOpen, setShowreelOpen] = useState(false);

  const featuredServices = services.filter((s) => s.visibility === 'Published').slice(0, 3);
  const previewFaqs = siteContent.faqs.slice(0, 2);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-deep-black text-pure-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 z-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
              {siteContent.brandSlogan}
            </p>
            <h1 className="font-headline text-[32px] leading-[38px] md:text-[64px] md:leading-[70px] font-bold tracking-[-1.5px] text-pure-white text-balance">
              {siteContent.heroHeadline}
            </h1>
            <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose text-pretty">
              {siteContent.heroSupportingText}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center justify-center gap-2 bg-metallic-gold text-deep-black px-7 py-3.5 rounded-sm font-body text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center justify-center gap-2 border border-dark-outline text-pure-white px-7 py-3.5 rounded-sm font-body text-sm font-semibold uppercase tracking-wider hover:border-metallic-gold hover:text-champagne-gold transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded border border-dark-outline-variant overflow-hidden bg-dark-surface-container">
              <ResilientImage
                src={STITCH_IMAGES.heroShowcase}
                alt="RAYMOND ADS luxury creative advertising studio"
                className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 border-t border-metallic-gold/40 pt-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
                  RAYMOND ADS STUDIO
                </span>
                <ArrowUpRight className="w-5 h-5 text-metallic-gold" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to RAYMOND ADS */}
      <section className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Introduction
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
              Strategic Visibility Built for Modern Brands
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-base leading-relaxed text-light-on-surface-variant text-pretty">
              RAYMOND ADS is an international-standard digital advertising agency headquartered in
              Ibadan, Oyo State, Nigeria. We partner with ambitious businesses, emerging creators,
              and established brands to build structured promotional presence across messaging
              networks, social media ecosystems, and AI-assisted commercial video.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
              >
                <span>About the Agency</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Advertising Services */}
      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
                Featured Services
              </p>
              <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
                Core Promotional Channels
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-light-primary hover:text-light-secondary cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {featuredServices.map((srv) => (
              <article
                key={srv.id}
                className="bg-light-surface border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-6 h-full hover:border-metallic-gold transition-colors duration-150"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center justify-between gap-3">
                    <h3 className="font-body text-lg font-semibold text-light-on-surface">
                      {srv.title}
                    </h3>
                    <ServiceIcon
                      iconKey={srv.iconKey}
                      className="w-5 h-5 text-light-secondary shrink-0"
                    />
                  </header>
                  <p className="text-sm leading-relaxed text-light-on-surface-variant text-pretty">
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
        </div>
      </section>

      {/* Our Advertising Solutions */}
      <section className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ResilientImage
              src={STITCH_IMAGES.solutionsCampaign}
              alt="RAYMOND ADS multi-platform advertising solutions"
              className="w-full aspect-[16/10] object-cover rounded border border-light-outline-variant"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
              Our Advertising Solutions
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
              Tailored Packages for Every Campaign Stage
            </h2>
            <p className="text-base leading-relaxed text-light-on-surface-variant text-pretty">
              Whether launching a new product, scaling a creator channel, or strengthening corporate
              brand visibility, our structured packages adapt to your exact platform mix and budget.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/packages')}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                View Advertising Packages
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Video Production Showcase */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
              AI Video Production
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-pure-white text-balance">
              Cinematic AI Commercials &amp; Brand Storytelling
            </h2>
            <p className="text-base leading-relaxed text-dark-on-surface-variant text-pretty">
              From sleek product advertising videos to high-impact social media promotional reels,
              our AI video studio crafts studio-grade visual narratives built to command attention.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/ai-video')}
                className="inline-flex items-center justify-center gap-2 bg-metallic-gold text-deep-black px-6 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors cursor-pointer"
              >
                <span>Explore AI Video Studio</span>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative rounded border border-dark-outline-variant overflow-hidden bg-dark-surface-container">
              <ResilientImage
                src={STITCH_IMAGES.aiVideoCinemaReel}
                alt="AI commercial video production showcase"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-deep-black/40 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  aria-label="Preview AI Video Production"
                  className="w-16 h-16 rounded-full bg-metallic-gold/90 text-deep-black flex items-center justify-center hover:bg-champagne-gold transition-colors cursor-pointer"
                >
                  <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Marketplace Preview */}
      <section className="bg-light-surface-low py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <ResilientImage
              src={STITCH_IMAGES.marketplacePreview}
              alt="RAYMOND ADS Digital Marketplace"
              className="w-full aspect-[4/3] object-cover rounded border border-light-outline-variant"
            />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
              Digital Marketplace
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
              Curated Digital Accounts &amp; Media Assets
            </h2>
            <p className="text-base leading-relaxed text-light-on-surface-variant text-pretty">
              Browse verified digital assets, channels, and promotional resources in our structured
              marketplace. Every listing is managed directly by our team with transparent
              enquiry-to-purchase support.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/marketplace')}
                className="inline-flex items-center justify-center border border-light-primary text-light-primary px-6 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-surface transition-colors cursor-pointer"
              >
                Browse Marketplace
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Why Choose Us
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
              Built on Strategy, Creative Craft &amp; Reach
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MousePointerClick,
                title: 'Strategic Advertising',
                desc: 'Structured campaign planning aligned with your commercial objectives.',
              },
              {
                icon: Network,
                title: 'Multiple Promotional Platforms',
                desc: 'Coordinated reach across WhatsApp, Telegram, TikTok, Instagram, Facebook, YouTube, and X.',
              },
              {
                icon: Clapperboard,
                title: 'Creative Production',
                desc: 'AI-powered commercial video and brand storytelling tailored for modern feeds.',
              },
              {
                icon: ShieldCheck,
                title: 'Professional Service',
                desc: 'Dedicated account communication from initial brief to campaign delivery.',
              },
              {
                icon: Users,
                title: 'Audience-Focused Campaigns',
                desc: 'Placements designed to connect your message with relevant, active communities.',
              },
              {
                icon: Eye,
                title: 'Business Visibility',
                desc: 'Consistent brand presence across the digital channels where your customers spend time.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 border border-light-outline-variant rounded bg-light-surface-low flex flex-col gap-3"
                >
                  <Icon className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                  <h3 className="font-body text-lg font-semibold text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm text-light-on-surface-variant">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-light-surface-low py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Client Feedback
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
              Customer Testimonials
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteContent.testimonials.map((t) => (
              <article
                key={t.id}
                className="bg-light-surface border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-6"
              >
                <p className="text-sm leading-relaxed text-light-on-surface-variant italic text-pretty">
                  “{t.quote}”
                </p>
                <div className="pt-4 border-t border-light-outline-variant">
                  <p className="text-lg font-semibold text-light-on-surface">{t.clientName}</p>
                  <p className="text-xs font-semibold text-light-on-surface-variant">
                    {t.brandRole}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="bg-light-surface py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
                Questions
              </p>
              <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-light-on-surface">
                Frequently Asked Questions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/faq')}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-light-primary hover:text-light-secondary cursor-pointer"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            {previewFaqs.map((faq, idx) => (
              <details key={faq.id} className="group py-4" open={idx === 0}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-2 text-light-on-surface hover:text-light-secondary">
                  <span className="font-body text-lg font-semibold">{faq.question}</span>
                  <Plus
                    className="w-5 h-5 text-light-secondary shrink-0 transition-transform duration-150 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 pb-2 pr-8">
                  <p className="text-sm leading-relaxed text-light-on-surface-variant">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Strong Contact CTA */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-24 border-t border-dark-outline-variant">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Ready to Launch
          </p>
          <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-pure-white text-balance">
            Put Your Brand in Front of the Right Audience
          </h2>
          <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
            Speak directly with RAYMOND ADS to plan your next digital campaign, AI video production,
            or marketplace enquiry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-metallic-gold text-deep-black px-7 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors cursor-pointer"
            >
              Get Started
            </button>
            <a
              href="https://wa.me/2347061896345"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-dark-outline text-pure-white px-7 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:border-metallic-gold hover:text-champagne-gold transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* AI Showreel Preview Modal */}
      {showreelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AI Video Showreel Preview"
          className="fixed inset-0 z-50 bg-deep-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl bg-dark-surface-container border border-dark-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 border-b border-dark-outline-variant flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                  RAYMOND ADS Studio Showreel
                </p>
                <h3 className="font-headline text-lg font-semibold text-pure-white">
                  {siteContent.showreelTitle}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close showreel modal"
                onClick={() => setShowreelOpen(false)}
                className="w-9 h-9 rounded-sm border border-dark-outline-variant text-pure-white flex items-center justify-center hover:border-metallic-gold cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-deep-black">
              <ResilientImage
                src={STITCH_IMAGES.aiVideoCinemaReel}
                alt="AI Video Showreel frame"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/90 via-deep-black/30 to-transparent flex flex-col justify-end p-6 gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
                  Master Commercial Reel · 4K 16:9 / 9:16 Deliverables
                </p>
                <p className="text-sm text-dark-on-surface-variant max-w-xl">
                  Includes AI commercial spots, luxury product showcases, vertical social reels, and
                  narrative brand films engineered for conversion.
                </p>
              </div>
            </div>
            <div className="px-6 py-4 bg-deep-black flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-dark-on-surface-variant">
                Reference URL: {siteContent.showreelUrl}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowreelOpen(false);
                    navigate('/ai-video');
                  }}
                  className="border border-dark-outline text-pure-white px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider hover:border-metallic-gold cursor-pointer"
                >
                  View AI Studio
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowreelOpen(false);
                    navigate('/contact', 'AI Video Creation');
                  }}
                  className="bg-metallic-gold text-deep-black px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-champagne-gold cursor-pointer"
                >
                  Request a Video Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
