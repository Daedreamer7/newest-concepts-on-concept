import type { Metadata } from 'next';
import { Home2026 } from '@/components/home/home-2026';

export const metadata: Metadata = {
  title: 'Concepts On Concepts — Stop planning. Start printing.',
  description:
    'Branding, websites, AI, systems, and marketing built by a Florida crew that actually ships. You bring the vision; we bring the build muscle.',
  openGraph: {
    title: 'Concepts On Concepts — We build it. You get paid.',
    description:
      'Branding, websites, business systems, AI, marketing, and hands-on execution for ambitious small businesses.',
    url: 'https://conceptsonconcepts.net',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Concepts On Concepts — Stop planning. Start printing.',
    description:
      'Business builds, digital systems, AI, marketing, and execution support — shipped, not promised.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
  alternates: {
    canonical: 'https://conceptsonconcepts.net',
  },
};

export default function Home() {
  return <Home2026 />;
}
