'use client';

import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { GlobalHeader } from './global-header';
import { GlobalFooter } from './global-footer';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChrome = pathname.startsWith('/dashboard') || pathname === '/login';

  if (isChrome) {
    return <>{children}</>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:p-4 focus:text-black">Skip to main content</a>
      <GlobalHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <GlobalFooter />
    </MotionConfig>
  );
}
