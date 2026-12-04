import React, { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import { useAgency } from '../../context/AgencyContext';
import { EnquiryItem, EnquiryStatus } from '../../types';

export const CustomerEnquiriesPage: React.FC = () => {
  const { enquiries, updateEnquiryStatus, updateEnquiryNote } = useAgency();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Enquiries');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      const sMatch = statusFilter === 'All Enquiries' || e.status === statusFilter;
      const qMatch =
        !q ||
        e.clientName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.service.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q);
      return sMatch && qMatch;
    });
  }, [enquiries, search, statusFilter]);

  const openReply = (enq: EnquiryItem) => {
    setSelectedEnquiry(enq);
    setNoteDraft(enq.adminNote || '');
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    updateEnquiryNote(selectedEnquiry.id, noteDraft);
    updateEnquiryStatus(selectedEnquiry.id, 'Responded');
    setSelectedEnquiry(null);
  };

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Client Inbox
          </p>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface">
            Customer Enquiries Management
          </h1>
        </div>
        <a
          href="https://wa.me/2347061896345"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-metallic-gold text-deep-black px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-champagne-gold transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Open WhatsApp Desk</span>
        </a>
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
            placeholder="Search by client name, email, or service..."
            className="w-full bg-light-surface-low border border-light-outline-variant rounded-sm pl-10 pr-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
          />
        </div>
        <select
          aria-label="Filter by enquiry status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-light-surface-low border border-light-outline-variant rounded-sm px-4 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
        >
          <option>All Enquiries</option>
          <option>New</option>
          <option>In Review</option>
          <option>Responded</option>
          <option>Archived</option>
        </select>
      </div>

      {/* Enquiries Table */}
      <div className="w-full overflow-x-auto bg-light-surface border border-light-outline-variant rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-low border-b border-light-outline-variant">
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Client Name
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Contact
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
              >
                Service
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
            {filtered.map((enq) => (
              <tr key={enq.id} className="hover:bg-light-surface-low">
                <td className="px-5 py-4 text-sm font-medium text-light-on-surface">
                  <div>{enq.clientName}</div>
                  <div className="text-xs text-light-on-surface-variant tabular-nums">
                    {enq.createdAt}
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-light-on-surface-variant">
                  <div>{enq.email}</div>
                  <div className="text-xs tabular-nums">{enq.phone}</div>
                </td>
                <td className="px-5 py-4 text-sm text-light-on-surface">{enq.service}</td>
                <td className="px-5 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${
                      enq.status === 'New'
                        ? 'bg-gold-container text-on-gold-container'
                        : 'bg-light-surface-container text-light-on-surface'
                    }`}
                  >
                    {enq.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openReply(enq)}
                    className="text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
                  >
                    Reply
                  </button>
                  {enq.status !== 'Responded' ? (
                    <button
                      type="button"
                      onClick={() => updateEnquiryStatus(enq.id, 'Responded')}
                      className="text-xs font-semibold text-light-on-surface-variant hover:underline cursor-pointer"
                    >
                      Mark Done
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateEnquiryStatus(enq.id, 'Archived')}
                      className="text-xs font-semibold text-light-on-surface-variant hover:underline cursor-pointer"
                    >
                      Archive
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-deep-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded overflow-hidden">
            <div className="px-6 py-4 bg-deep-black text-pure-white flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-metallic-gold">
                  {selectedEnquiry.service}
                </p>
                <h3 className="font-headline text-lg font-semibold">
                  {selectedEnquiry.clientName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="text-pure-white hover:text-metallic-gold cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveNote} className="p-6 flex flex-col gap-4">
              <div className="bg-light-surface-low border border-light-outline-variant rounded p-4 text-sm text-light-on-surface">
                <p className="text-xs font-semibold uppercase tracking-wider text-light-secondary mb-1">
                  Client Message
                </p>
                <p>{selectedEnquiry.message}</p>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">Status</span>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as EnquiryStatus;
                    updateEnquiryStatus(selectedEnquiry.id, nextStatus);
                    setSelectedEnquiry({ ...selectedEnquiry, status: nextStatus });
                  }}
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2 text-sm"
                >
                  <option value="New">New</option>
                  <option value="In Review">In Review</option>
                  <option value="Responded">Responded</option>
                  <option value="Archived">Archived</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Internal Response / Follow-up Note
                </span>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Record follow-up notes or quoted pricing..."
                  className="bg-light-surface border border-light-outline-variant rounded-sm px-3.5 py-2.5 text-sm"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                      `Re: ${selectedEnquiry.service} — RAYMOND ADS`
                    )}`}
                    className="text-xs font-semibold uppercase tracking-wider text-light-secondary hover:underline"
                  >
                    Email Client
                  </a>
                  <a
                    href={`https://wa.me/${selectedEnquiry.phone.replace(/\D/g, '') || '2347061896345'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold uppercase tracking-wider text-light-secondary hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 bg-light-primary text-light-on-primary rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Save &amp; Mark Responded
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
