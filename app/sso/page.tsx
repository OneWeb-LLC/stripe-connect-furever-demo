import {Suspense} from 'react';
import {SsoClient} from './SsoClient';

export const dynamic = 'force-dynamic';

export default function SsoPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center p-6">
          <h1 className="text-2xl font-semibold">Signing you in…</h1>
        </main>
      }
    >
      <SsoClient />
    </Suspense>
  );
}