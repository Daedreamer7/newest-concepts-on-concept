import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Branding | Concepts On Concepts — Premium Identity Systems',
  description: 'Brand identity, visual direction, sales assets, and social templates. Look like a real company from day one.',
};

export default function BrandingPage() {
  return (
    <ServicePageTemplate
      current="Branding & Brand Kits"
      title="Look Like a Real Company From Day One."
      subtitle="We build premium identity systems so your business feels credible, sharp, and ready to sell from the first touchpoint."
      quote="No side-hustle vibes. Clean, bold identity that supports higher-ticket trust."
      sections={[
        {
          title: "Identity System",
          bullets: [
            'Logo suite and visual direction built for practical use',
            'Core color + typography standards with high contrast',
            'Voice and messaging guide for consistent positioning',
            'Foundational style kit for social and sales assets',
          ],
        },
        {
          title: "Sales Assets",
          bullets: [
            'Business cards, flyers, and one-page collateral',
            'Social templates designed for speed and consistency',
            'Offer-aligned visuals that support conversion',
            'Reusable components so content stays on-brand',
          ],
        },
        {
          title: "Integration",
          bullets: [
            'Structured to flow directly into website and marketing builds',
            'Optional expansion into full business build package',
            'Local-first brand language for Pace, FL credibility',
            'Clear handoff files and usage guidelines',
          ],
        },
      ]}
      related={[
        { href: '/services/websites', label: 'Website & Digital Presence' },
        { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
        { href: '/services/marketing', label: 'Marketing Systems' },
      ]}
      faqs={[
        {
          q: 'Do I get editable files?',
          a: 'Yes, we provide usable assets and straightforward handoff materials.',
        },
        {
          q: 'Can you match my existing visuals?',
          a: 'Yes, we can evolve what works or rebuild from scratch.',
        },
        {
          q: 'Is this only for new businesses?',
          a: 'No. Rebrands and cleanup projects are common.',
        },
      ]}
    />
  );
}
