import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Launch Kits | Concepts On Concepts — Fast-Cash Service Launches',
  description: 'Service-based launch kits for cleaning and local businesses. Pricing, scripts, outreach, and booking — launched in weeks.',
};

export default function LaunchKitsPage() {
  return (
    <ServicePageTemplate
      current="Service-Based Launch Kits"
      title="Fast-Cash Hustles. Launched in Weeks."
      subtitle="Turn local services into real businesses with structured pricing, outreach, and booking systems that move quickly."
      quote="Cleaning kit client hit first $3k in 18 days."
      sections={[
        {
          title: "Launch Kit Core",
          bullets: [
            'Service package architecture and ready-to-use pricing sheets',
            'Sales scripts for calls, texts, and local outreach',
            'Flyers and local promo collateral with clear CTA paths',
            'Booking flow mapped for fewer dropped leads',
          ],
        },
        {
          title: "Visibility Setup",
          bullets: [
            'Localized hooks and messaging for quick lead generation',
            'Lightweight landing page option for first conversions',
            'Basic brand assets to look established from day one',
            'Simple follow-up cadence for quote conversion',
          ],
        },
        {
          title: "Scale Path",
          bullets: [
            'Ideal for side-hustlers chasing fast, practical revenue',
            'Optional done-for-you expansion into full business build',
            'Execution support add-ons through assistant services',
            'Roadmap to transition from hustle to stable operation',
          ],
        },
      ]}
      related={[
        { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
        { href: '/services/branding', label: 'Branding & Brand Kits' },
        { href: '/services/marketing', label: 'Marketing Systems' },
      ]}
      faqs={[
        {
          q: 'Which industries fit these kits?',
          a: 'Cleaning, pressure washing, and many local service businesses.',
        },
        {
          q: 'Can this include a website?',
          a: 'Yes, we can add a focused landing page for lead capture.',
        },
        {
          q: 'How soon can I start selling?',
          a: 'Most clients can begin outreach within days after setup.',
        },
      ]}
    />
  );
}
