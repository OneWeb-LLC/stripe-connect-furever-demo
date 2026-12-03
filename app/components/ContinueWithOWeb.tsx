'use client';

import {isOwebSatelliteEnabled, owebLoginUrl} from '@/lib/oweb/constants';

export function ContinueWithOWeb() {
  if (!isOwebSatelliteEnabled()) {
    return null;
  }

  return (
    <a
      href={owebLoginUrl({launch: true})}
      className="flex w-full items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted"
    >
      Continue with OWeb
    </a>
  );
}