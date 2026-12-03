'use client';

import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {signIn} from 'next-auth/react';
import {useEffect, useState} from 'react';
import {isOwebSatelliteEnabled} from '@/lib/oweb/constants';
import {formatSsoError} from '@/lib/oweb/sso-errors';
import {supabase} from '@/lib/supabase/client';

export function SsoClient() {
  const searchParams = useSearchParams();
  const launchToken = searchParams.get('launch_token')?.trim() ?? '';
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOwebSatelliteEnabled()) {
      setError(formatSsoError('sso_not_configured'));
      return;
    }
    if (!launchToken) {
      setError(formatSsoError('missing_launch_token'));
      return;
    }

    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch('/api/oweb/sso/redeem', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({launchToken}),
        });
        const payload = (await res.json()) as {
          error?: string;
          accessToken?: string;
          refreshToken?: string | null;
          email?: string;
          bridgeToken?: string;
        };
        if (!res.ok) {
          throw new Error(payload.error ?? 'invalid_launch_token');
        }
        if (cancelled) {
          return;
        }

        try {
          const {error: sessionError} = await supabase().auth.setSession({
            access_token: payload.accessToken!,
            refresh_token: payload.refreshToken ?? '',
          });
          if (sessionError) {
            console.warn('[furever] supabase setSession', sessionError.message);
          }
        } catch {
          /* optional when bridging into NextAuth */
        }

        const signInResult = await signIn('oweb_sso', {
          redirect: false,
          email: payload.email,
          bridgeToken: payload.bridgeToken,
        });
        if (signInResult?.error) {
          throw new Error(signInResult.error);
        }
        window.location.assign('/home');
      } catch (e) {
        if (cancelled) {
          return;
        }
        const raw = e instanceof Error ? e.message : 'invalid_launch_token';
        setError(formatSsoError(raw));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [launchToken]);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">
        {error ? 'Could not sign you in' : 'Signing you in…'}
      </h1>
      <p className="text-secondary">
        {error ?? 'Completing secure handoff from OWeb.'}
      </p>
      {error && (
        <Link href="/login" className="font-medium text-accent">
          Back to sign in
        </Link>
      )}
    </main>
  );
}