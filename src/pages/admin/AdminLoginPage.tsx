import React, { useState } from 'react';
import { useAgency } from '../../context/AgencyContext';

export const AdminLoginPage: React.FC = () => {
  const { loginAdmin, navigate } = useAgency();
  const [email, setEmail] = useState('raymondads7@gmail.com');
  const [password, setPassword] = useState('raymond2026');
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState('');
  const [resetNotice, setResetNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = loginAdmin(email, password);
    if (!result.ok && result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-deep-black text-pure-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-light-surface text-light-on-surface border border-dark-outline-variant rounded p-8 lg:p-10 flex flex-col gap-7">
        <div className="flex flex-col items-center text-center gap-3 border-b border-light-outline-variant pb-6">
          <span className="w-10 h-10 rounded-sm border border-metallic-gold flex items-center justify-center bg-deep-black">
            <span className="font-headline text-xl text-metallic-gold font-bold">R</span>
          </span>
          <div>
            <h1 className="font-headline text-2xl font-bold text-light-on-surface">
              RAYMOND ADS
            </h1>
            <p className="text-xs font-semibold uppercase tracking-widest text-light-secondary mt-1">
              Agency Admin Portal
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-light-error-container text-light-on-error-container rounded-sm text-xs font-medium">
            {error}
          </div>
        )}

        {resetNotice && (
          <div className="p-3 bg-gold-container text-on-gold-container rounded-sm text-xs">
            Access reset instructions: Use <strong>raymondads7@gmail.com</strong> with the prefilled
            agency passphrase or any 4+ character password to access the dashboard.
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Admin Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="raymondads7@gmail.com"
              required
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:outline-none"
            />
          </label>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-light-on-surface-variant cursor-pointer">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="rounded-sm border-light-outline-variant text-light-primary focus:ring-metallic-gold"
              />
              <span>Keep me signed in</span>
            </label>
            <button
              type="button"
              onClick={() => setResetNotice((prev) => !prev)}
              className="text-light-secondary hover:underline text-xs font-semibold cursor-pointer"
            >
              Reset access
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-deep-black text-pure-white py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Sign In to Dashboard
          </button>
        </form>

        <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between text-xs text-light-on-surface-variant">
          <span>Ibadan Agency Desk</span>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-light-on-surface hover:text-light-secondary underline underline-offset-4 cursor-pointer"
          >
            Return to Website
          </button>
        </div>
      </div>
    </div>
  );
};
