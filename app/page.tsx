import type { Metadata } from 'next';
import { Home2026 } from '@/components/home/home-2026';

export const metadata: Metadata = {
  title: 'Build the thing. Make it work.',
  description:
    'Branding, websites, business systems, marketing, local SEO, and hands-on support for ambitious small businesses. Based in Pace, Florida; available remotely.',
  openGraph: {
    title: 'Concepts On Concepts — Build, Launch & Run Your Business | Pace, FL',
    description:
      'Branding, websites, business systems, marketing, local SEO, and hands-on support for ambitious small businesses.',
    url: 'https://conceptsonconcepts.net',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Concepts On Concepts — Build the thing. Make it work.',
    description:
      'Practical business builds, digital systems, marketing, and execution support.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
  alternates: {
    canonical: 'https://conceptsonconcepts.net',
  },
};

export default function Home() {
  return <Home2026 />;
}
