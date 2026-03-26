import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Websites | Concepts On Concepts — Built to Convert',
  description: 'Custom mobile-first websites with clear offers, strong structure, and SEO foundations. Built to sell, not just look pretty.',
};

export default function WebsitesPage() {
  return (
    <ServicePageTemplate
      current="Website & Digital Presence"
      title="Websites Built to Convert — Not Just Look Pretty."
      subtitle="Custom mobile-first builds with clear offers, strong structure, and SEO foundations baked in from launch."
      quote="Your site should sell, schedule, and support operations — not sit there looking expensive."
      sections={[
        {
          title: "Conversion-First Build",
          bullets: [
            'Custom pages mapped to offers and buyer intent',
            'High-clarity CTA hierarchy and form flow design',
            'Service pages built for skimmability in under 10 seconds',
            'Fast-loading structure with accessibility-first contrast',
          ],
        },
        {
          title: "SEO + Local Presence",
          bullets: [
            'On-page structure with local relevance for Pace, FL visibility',
            'Search-friendly metadata and service route architecture',
            'Internal linking between services and conversion points',
            'Foundation-level technical setup for future growth',
          ],
        },
        {
          title: "Connected Stack",
          bullets: [
            'Integrated forms, booking, and follow-up pathways',
            'Portfolio and proof blocks with easy content updates',
            'Aligned with brand kit and marketing plan',
            'Ready to extend into dashboards and client portals',
          ],
        },
      ]}
      related={[
        { href: '/services/branding', label: 'Branding & Brand Kits' },
        { href: '/services/operations', label: 'Operations & Custom Tools' },
        { href: '/services/growth', label: 'Ongoing Growth & Management' },
      ]}
      faqs={[
        {
          q: 'Do you use templates?',
          a: 'No. Builds are custom around your offer and conversion goals.',
        },
        {
          q: 'Can you improve my current site instead?',
          a: 'Yes. We can optimize existing pages or rebuild where needed.',
        },
        {
          q: 'Will it work well on mobile?',
          a: 'Yes, mobile is prioritized from the first layout decisions.',
        },
      ]}
    />
  );
}
