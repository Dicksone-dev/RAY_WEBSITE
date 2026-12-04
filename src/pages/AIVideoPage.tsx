import React, { useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { GENERATED_IMAGES, STITCH_IMAGES } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

const PRODUCTION_PILLARS = [
  {
    id: 'commercial',
    title: 'AI Commercial Production',
    description:
      'High-impact commercial spots crafted for launch campaigns, digital billboards, and multi-platform distribution.',
    image: GENERATED_IMAGES.aiCommercial,
    aspect: '16:9 Cinema Commercial',
  },
  {
    id: 'product',
    title: 'Product Advertising Videos',
    description:
      'Studio-lit product showcases and dynamic visual demonstrations built to highlight craftsmanship and value.',
    image: GENERATED_IMAGES.aiProduct,
    aspect: 'Studio Product Showcase',
  },
  {
    id: 'social',
    title: 'Social Media Promotional Videos',
    description:
      'Vertical and square promotional cuts paced specifically for TikTok, Instagram Reels, YouTube Shorts, and WhatsApp Status.',
    image: GENERATED_IMAGES.aiSocialReel,
    aspect: '9:16 Social Feed Reel',
  },
  {
    id: 'storytelling',
    title: 'Brand Storytelling',
    description:
      'Narrative-driven brand films that articulate your mission, identity, and market positioning with editorial polish.',
    image: GENERATED_IMAGES.aiBrandStory,
    aspect: 'Narrative Brand Film',
  },
];

export const AIVideoPage: React.FC = () => {
  const { navigate, siteContent } = useAgency();
  const [activePreview, setActivePreview] = useState<{
    title: string;
    image: string;
    subtitle: string;
  } | null>(null);

  return (
    <>
      {/* Cinematic Video Showcase Hero */}
      <section className="bg-deep-black text-pure-white py-16 lg:py-24 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-3xl flex flex-col gap-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
              AI Video Production
            </p>
            <h1 className="font-headline text-[32px] leading-[38px] md:text-[64px] md:leading-[70px] font-bold tracking-[-1.5px] text-pure-white text-balance">
              Cinema-Grade AI Commercials Built for Attention
            </h1>
            <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
              From flagship brand films to high-converting product ads and social media reels,
              RAYMOND ADS produces bespoke AI video assets tailored to your campaign goals.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact', 'AI Video Creation')}
                className="inline-flex items-center justify-center gap-2 bg-metallic-gold text-deep-black px-7 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors cursor-pointer"
              >
                <span>Request a Video Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Cinematic Preview Frame */}
          <div className="relative rounded border border-dark-outline-variant overflow-hidden bg-dark-surface-container">
            <ResilientImage
              src={STITCH_IMAGES.aiVideoCinemaReel}
              alt="RAYMOND ADS AI Video Production Showreel"
              className="w-full aspect-video object-cover"
            />
            <div className="absolute inset-0 bg-deep-black/45 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <button
                type="button"
                aria-label="Play AI Video Showreel"
                onClick={() =>
                  setActivePreview({
                    title: siteContent.showreelTitle,
                    image: STITCH_IMAGES.aiVideoCinemaReel,
                    subtitle: `Reference: ${siteContent.showreelUrl}`,
                  })
                }
                className="w-20 h-20 rounded-full bg-metallic-gold/95 text-deep-black flex items-center justify-center hover:bg-champagne-gold transition-colors cursor-pointer"
              >
                <Play className="w-9 h-9 fill-current ml-1" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
                {siteContent.showreelTitle}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Production Formats
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-light-on-surface">
              Four Pillars of AI Video Creation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCTION_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-light-surface-low border border-light-outline-variant rounded p-8 flex flex-col gap-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActivePreview({
                      title: pillar.title,
                      image: pillar.image,
                      subtitle: pillar.aspect,
                    })
                  }
                  className="group relative aspect-video rounded bg-deep-black border border-dark-outline-variant overflow-hidden cursor-pointer text-left"
                >
                  <ResilientImage
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-deep-black/35 group-hover:bg-deep-black/20 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-metallic-gold/90 text-deep-black flex items-center justify-center">
                      <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
                <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-light-on-surface-variant">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Production Process */}
      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mb-3">
              Workflow
            </p>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-light-on-surface">
              Our Video Production Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: 'Step One',
                title: 'Creative Brief',
                desc: 'Define campaign objectives, target audience, platform aspect ratios, and brand references.',
              },
              {
                step: 'Step Two',
                title: 'Script & Visual Direction',
                desc: 'Structure pacing, voiceover script, and visual scene direction aligned with your brand tone.',
              },
              {
                step: 'Step Three',
                title: 'AI Generation & Edit',
                desc: 'Produce cinematic AI sequences, sound design, and editorial color grading.',
              },
              {
                step: 'Step Four',
                title: 'Final Delivery',
                desc: 'Receive broadcast-ready exports formatted for your chosen advertising channels.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-light-surface border border-light-outline-variant rounded p-6 flex flex-col gap-3"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-light-on-surface">{item.title}</h3>
                <p className="text-sm text-light-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-deep-black text-pure-white rounded p-8 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-2xl md:text-3xl font-semibold text-pure-white">
                Commission Your Next AI Commercial
              </h3>
              <p className="text-sm text-dark-on-surface-variant">
                Share your concept and receive a custom production quote.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact', 'AI Video Creation')}
              className="bg-metallic-gold text-deep-black px-7 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors shrink-0 cursor-pointer"
            >
              Request a Video Quote
            </button>
          </div>
        </div>
      </section>

      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.title}
          className="fixed inset-0 z-50 bg-deep-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl bg-dark-surface-container border border-dark-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 border-b border-dark-outline-variant flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                  {activePreview.subtitle}
                </p>
                <h3 className="font-headline text-lg font-semibold text-pure-white">
                  {activePreview.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActivePreview(null)}
                className="w-9 h-9 rounded-sm border border-dark-outline-variant text-pure-white flex items-center justify-center hover:border-metallic-gold cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video bg-deep-black relative">
              <ResilientImage
                src={activePreview.image}
                alt={activePreview.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 py-4 bg-deep-black flex items-center justify-between gap-4">
              <span className="text-xs text-dark-on-surface-variant">
                Delivered in 16:9, 9:16, and 1:1 formats with licensed audio.
              </span>
              <button
                type="button"
                onClick={() => {
                  setActivePreview(null);
                  navigate('/contact', 'AI Video Creation');
                }}
                className="bg-metallic-gold text-deep-black px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-champagne-gold cursor-pointer"
              >
                Book This Format
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
