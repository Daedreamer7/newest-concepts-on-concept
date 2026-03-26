import type { ReactNode } from 'react';
import { ServicesPageChrome } from './_components/service-shell';

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <ServicesPageChrome>{children}</ServicesPageChrome>;
}
