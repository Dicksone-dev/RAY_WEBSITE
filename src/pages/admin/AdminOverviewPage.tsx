import React from 'react';
import { useAgency } from '../../context/AgencyContext';

export const AdminOverviewPage: React.FC = () => {
  const { services, marketplace, enquiries, navigate } = useAgency();

  const activeServicesCount = services.filter((s) => s.visibility === 'Published').length;
  const activeMarketplaceCount = marketplace.filter((m) => m.status !== 'Draft').length;
  const pendingEnquiriesCount = enquiries.filter(
    (e) => e.status === 'New' || e.status === 'In Review'
  ).length;
  const aiVideoRequestsCount = enquiries.filter((e) =>
    e.service.toLowerCase().includes('video')
  ).length;

  const recentEnquiries = enquiries.slice(0, 5);

  const badgeStyle = (status: string) => {
    if (status === 'New') return 'bg-gold-container text-on-gold-container';
    return 'bg-light-surface-container text-light-on-surface';
  };

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Admin Workspace
          </p>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface">
            Agency Overview
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/services')}
            className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Manage Services
          </button>
        </div>
      </header>

      {/* Live Overview Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <article className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
            Active Services
          </span>
          <span className="font-headline text-4xl font-bold text-light-on-surface tabular-nums">
            {activeServicesCount}
          </span>
          <span className="text-sm text-light-secondary">Services catalog</span>
        </article>
        <article className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
            Marketplace Listings
          </span>
          <span className="font-headline text-4xl font-bold text-light-on-surface tabular-nums">
            {activeMarketplaceCount}
          </span>
          <span className="text-sm text-light-secondary">Active inventory</span>
        </article>
        <article className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
            Pending Enquiries
          </span>
          <span className="font-headline text-4xl font-bold text-light-on-surface tabular-nums">
            {pendingEnquiriesCount}
          </span>
          <span className="text-sm text-light-secondary">Awaiting response</span>
        </article>
        <article className="bg-light-surface-low border border-light-outline-variant rounded p-6 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
            AI Video Requests
          </span>
          <span className="font-headline text-4xl font-bold text-light-on-surface tabular-nums">
            {aiVideoRequestsCount}
          </span>
          <span className="text-sm text-light-secondary">Quote pipeline</span>
        </article>
      </section>

      {/* Recent Enquiries Table */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
            Recent Enquiries
          </h2>
          <button
            type="button"
            onClick={() => navigate('/admin/enquiries')}
            className="text-xs font-semibold uppercase tracking-wider text-light-secondary hover:underline cursor-pointer text-left"
          >
            View All Enquiries
          </button>
        </div>

        <div className="w-full overflow-x-auto bg-light-surface border border-light-outline-variant rounded">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-low border-b border-light-outline-variant">
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
                >
                  Client
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant"
                >
                  Service Requested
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
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {recentEnquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-light-surface-low">
                  <td className="px-5 py-4 text-sm font-medium text-light-on-surface">
                    {enq.clientName}
                  </td>
                  <td className="px-5 py-4 text-sm text-light-on-surface-variant">{enq.service}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${badgeStyle(
                        enq.status
                      )}`}
                    >
                      {enq.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => navigate('/admin/enquiries')}
                      className="text-xs font-semibold text-light-secondary hover:underline cursor-pointer"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};
