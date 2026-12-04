import React, { useRef, useState } from 'react';
import { Save } from 'lucide-react';
import { useAgency } from '../../context/AgencyContext';

export const WebsiteContentPage: React.FC = () => {
  const { siteContent, updateSiteContent } = useAgency();

  const [brandSlogan, setBrandSlogan] = useState(siteContent.brandSlogan);
  const [heroHeadline, setHeroHeadline] = useState(siteContent.heroHeadline);
  const [heroSupportingText, setHeroSupportingText] = useState(siteContent.heroSupportingText);
  const [founderStatement, setFounderStatement] = useState(siteContent.founderStatement);
  const [founderPortraitUrl, setFounderPortraitUrl] = useState(siteContent.founderPortraitUrl);
  const [showreelTitle, setShowreelTitle] = useState(siteContent.showreelTitle);
  const [showreelUrl, setShowreelUrl] = useState(siteContent.showreelUrl);
  const [testimonials, setTestimonials] = useState(siteContent.testimonials);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFounderPortraitUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleTestimonialChange = (id: string, field: 'quote' | 'clientName' | 'brandRole', val: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: val } : t))
    );
  };

  const handlePublish = () => {
    updateSiteContent({
      brandSlogan: brandSlogan.trim() || siteContent.brandSlogan,
      heroHeadline: heroHeadline.trim() || siteContent.heroHeadline,
      heroSupportingText: heroSupportingText.trim() || siteContent.heroSupportingText,
      founderStatement: founderStatement.trim() || siteContent.founderStatement,
      founderPortraitUrl,
      showreelTitle: showreelTitle.trim() || siteContent.showreelTitle,
      showreelUrl: showreelUrl.trim() || siteContent.showreelUrl,
      testimonials,
    });
  };

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            CMS &amp; Copy
          </p>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface">
            Website Content Management
          </h1>
        </div>
        <button
          type="button"
          onClick={handlePublish}
          className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>Publish Changes</span>
        </button>
      </header>

      {/* Content Editing Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-5">
          <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
            Homepage Hero &amp; Slogan
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Brand Slogan
            </span>
            <input
              type="text"
              value={brandSlogan}
              onChange={(e) => setBrandSlogan(e.target.value)}
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Hero Headline
            </span>
            <input
              type="text"
              value={heroHeadline}
              onChange={(e) => setHeroHeadline(e.target.value)}
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Hero Supporting Text
            </span>
            <textarea
              rows={3}
              value={heroSupportingText}
              onChange={(e) => setHeroSupportingText(e.target.value)}
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
        </section>

        <section className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-5">
          <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
            Founder Profile &amp; AI Showreel
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Founder Statement
            </span>
            <textarea
              rows={3}
              value={founderStatement}
              onChange={(e) => setFounderStatement(e.target.value)}
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Founder Profile Portrait
            </span>
            <div className="flex items-center justify-between gap-4 bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3">
              <span className="text-sm text-light-on-surface-variant truncate">
                {siteContent.founderName} — {siteContent.founderRole}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePortraitUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-light-secondary hover:underline cursor-pointer"
              >
                Upload Portrait
              </button>
            </div>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              AI Video Showreel Title
            </span>
            <input
              type="text"
              value={showreelTitle}
              onChange={(e) => setShowreelTitle(e.target.value)}
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              AI Video Showreel URL / Asset
            </span>
            <input
              type="text"
              value={showreelUrl}
              onChange={(e) => setShowreelUrl(e.target.value)}
              placeholder="Upload or link master showreel..."
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>
        </section>
      </div>

      {/* Testimonials Editor */}
      <section className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-5">
        <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
          Client Testimonials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="bg-light-surface border border-light-outline-variant rounded p-4 flex flex-col gap-3"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-light-secondary">
                Testimonial Slot 0{idx + 1}
              </span>
              <textarea
                rows={3}
                value={t.quote}
                onChange={(e) => handleTestimonialChange(t.id, 'quote', e.target.value)}
                className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={t.clientName}
                onChange={(e) => handleTestimonialChange(t.id, 'clientName', e.target.value)}
                placeholder="Client Name"
                className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={t.brandRole}
                onChange={(e) => handleTestimonialChange(t.id, 'brandRole', e.target.value)}
                placeholder="Brand / Role"
                className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
