'use client';

import { useEffect } from 'react';
import Button from '@/components/ui/Button';

export default function LoginError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-state">
      <div className="page-state__card">
        <span className="page-state__eyebrow">Page Error</span>
        <h1>We hit a problem loading the login screen.</h1>
        <p>Please retry the page. If it keeps happening, we can inspect the route-level error next.</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </main>
  );
}
