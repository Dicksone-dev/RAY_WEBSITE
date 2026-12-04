import React from 'react';
import { Plus } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';

export const FaqPage: React.FC = () => {
  const { siteContent, navigate } = useAgency();

  return (
    <>
      <section className="bg-deep-black text-pure-white py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
            Frequently Asked Questions
          </p>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] font-bold text-pure-white">
            Answers &amp; Agency Policies
          </h1>
          <p className="text-base leading-relaxed text-dark-on-surface-variant">
            Clear guidance on our advertising services, packages, payments, campaign workflows, AI
            video production, and marketplace enquiries.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            {siteContent.faqs.map((faq, idx) => (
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

          <div className="mt-14 p-8 bg-light-surface-low border border-light-outline-variant rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                Still have a specific question?
              </h2>
              <p className="text-sm text-light-on-surface-variant mt-1">
                Message our team directly for tailored assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-light-primary text-light-on-primary px-6 py-3 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
