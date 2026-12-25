import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { api } from '../lib/api';
import { Spinner } from './ui';

/**
 * Shown on every protected page while the signed-in account's email is
 * unverified. Dismissable for the browser session; it returns next session
 * (and is gone for good once the account is verified).
 */
function VerifyEmailBanner({ userId, email }: { userId: string; email: string }) {
  const storageKey = `nuria_verify_banner_dismissed:${userId}`;
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  });
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (dismissed) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      /* storage unavailable — dismiss for this page view only */
    }
    setDismissed(true);
  };

  const resend = async () => {
    setSending(true);
    setMessage(null);
    setError(null);
    try {
      const result = await api.auth.resendVerification(email);
      setMessage(result.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to resend the verification email.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div role="status" className="border-b border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 py-2.5 text-sm text-amber-900 sm:items-center sm:px-6">
        <p className="flex-1">
          Your email isn&apos;t verified yet. Check your inbox, or{' '}
          <button
            type="button"
            onClick={resend}
            disabled={sending}
            className="font-semibold underline underline-offset-2 hover:text-amber-950 disabled:opacity-60"
          >
            resend the verification email
          </button>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss verification notice"
          className="rounded p-0.5 text-lg leading-none text-amber-700 hover:bg-amber-100"
        >
          &times;
        </button>
      </div>
      {(message || error) && (
        <div className="mx-auto max-w-6xl px-4 pb-2 text-xs sm:px-6">
          {message && <p className="text-emerald-700">{message}</p>}
          {error && <p className="text-red-600">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8 text-brand" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <>
      {!user.verified && <VerifyEmailBanner key={user.id} userId={user.id} email={user.email} />}
      <Outlet />
    </>
  );
}
