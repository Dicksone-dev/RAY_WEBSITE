import React, { useEffect, useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';

const SERVICE_OPTIONS = [
  'WhatsApp Advertising',
  'Telegram Advertising',
  'TikTok Promotion',
  'Instagram Promotion',
  'Facebook Advertising',
  'YouTube Promotion',
  'X (Twitter) Advertising',
  'Social Media Growth',
  'WhatsApp Channels and Groups',
  'Digital Accounts Marketplace',
  'AI Video Creation',
  'Business and Brand Advertising',
  'Social Media Promotion Packages',
  'WhatsApp Advertising Packages',
  'Telegram Advertising Packages',
  'TikTok Promotion Packages',
];

export const ContactPage: React.FC = () => {
  const {
    prefillService,
    setPrefillService,
    prefillMessage,
    setPrefillMessage,
    submitEnquiry,
  } = useAgency();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(prefillService || '');
  const [message, setMessage] = useState(prefillMessage || '');
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (prefillService) {
      setService(prefillService);
      setPrefillService('');
    }
    if (prefillMessage) {
      setMessage(prefillMessage);
      setPrefillMessage('');
    }
  }, [prefillService, prefillMessage, setPrefillService, setPrefillMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, email address, and project message.');
      return;
    }

    const created = submitEnquiry({
      clientName: name.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      service: service || 'General Advertising Enquiry',
      message: message.trim(),
    });

    setSubmittedId(created.id);
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setMessage('');
  };

  return (
    <>
      <section className="bg-deep-black text-pure-white py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Contact RAYMOND ADS
          </p>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold text-pure-white">
            Start Your Campaign Enquiry
          </h1>
          <p className="text-base leading-relaxed text-dark-on-surface-variant max-w-prose">
            Submit your project details below or reach our advertising desk directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-light-surface-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded p-8 lg:p-10">
            <h2 className="font-headline text-2xl md:text-3xl font-semibold text-light-on-surface mb-6">
              Send an Enquiry
            </h2>

            {submittedId && (
              <div className="mb-6 p-4 bg-gold-container border border-metallic-gold rounded-sm flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-on-gold-container shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-on-gold-container">
                  <p className="font-semibold">Enquiry received by RAYMOND ADS</p>
                  <p className="mt-0.5">
                    Your brief has been logged to our Admin Enquiries Desk (Ref:{' '}
                    <span className="font-mono">{submittedId}</span>). For immediate turnaround,
                    you may also message us directly on WhatsApp.
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 bg-light-error-container text-light-on-error-container rounded-sm text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                    Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 ..."
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                    Service Selection
                  </span>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
                  >
                    <option value="">Select a service or package</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                  Message
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Describe your brand, campaign goals, or marketplace enquiry..."
                  className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="bg-light-primary text-light-on-primary px-7 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
                <a
                  href={`https://wa.me/2347061896345?text=${encodeURIComponent(
                    `Hello RAYMOND ADS${service ? ` — Enquiry regarding ${service}` : ''}${
                      message ? `: ${message}` : ''
                    }`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-metallic-gold text-deep-black px-6 py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Contact</span>
                </a>
              </div>
            </form>
          </div>

          {/* Business Contact Information */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-deep-black text-pure-white border border-dark-outline-variant rounded p-8 flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold mb-2">
                  Direct Channels
                </p>
                <h2 className="font-headline text-2xl font-semibold text-pure-white">
                  Business Information
                </h2>
              </div>

              <div className="flex flex-col gap-4 border-t border-dark-outline-variant pt-5">
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-metallic-gold mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark-on-surface-variant">
                      Website
                    </p>
                    <p className="text-base text-pure-white">https://raymondads.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-metallic-gold mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark-on-surface-variant">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href="tel:+2347061896345"
                      className="text-base text-pure-white hover:text-champagne-gold tabular-nums"
                    >
                      +234 706 189 6345
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-metallic-gold mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark-on-surface-variant">
                      Email
                    </p>
                    <a
                      href="mailto:raymondads7@gmail.com"
                      className="text-base text-pure-white hover:text-champagne-gold"
                    >
                      raymondads7@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-metallic-gold mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark-on-surface-variant">
                      Location
                    </p>
                    <p className="text-base text-pure-white">Ibadan, Oyo State, Nigeria.</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-dark-outline-variant pt-5 flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-champagne-gold">
                  Social Media
                </p>
                <p className="text-sm text-dark-on-surface-variant">
                  Instagram: <span className="text-pure-white">Raymond ads</span>
                </p>
                <p className="text-sm text-dark-on-surface-variant">
                  Facebook: <span className="text-pure-white">Raymond ads</span>
                </p>
                <p className="text-sm text-dark-on-surface-variant">
                  Telegram: <span className="text-pure-white">Raymondads</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
