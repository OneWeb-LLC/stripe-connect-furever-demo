export const FUREVER_APP_ID = 'furever' as const;

export const FUREVER_DEFAULT_PUBLIC_URL = 'https://furever-oweb.vercel.app';

/** Supabase auth storage key — must match OWeb when sharing Auth. */
export const SUPABASE_AUTH_STORAGE_KEY = 'ao-supabase-auth';

export function isOwebSatelliteEnabled(): boolean {
  return process.env.NEXT_PUBLIC_OWEB_SATELLITE === 'on';
}

export function getOwebAppUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_OWEB_APP_URL;
  return (fromEnv || 'https://oweb.one').replace(/\/$/, '');
}

export function getFureverPublicUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_FUREVER_PUBLIC_URL;
  return (fromEnv || FUREVER_DEFAULT_PUBLIC_URL).replace(/\/$/, '');
}

export function owebLoginUrl(options?: {launch?: boolean}): string {
  const base = getOwebAppUrl();
  const url = new URL('/login', base);
  if (options?.launch) {
    url.searchParams.set('launch', FUREVER_APP_ID);
  }
  return url.toString();
}