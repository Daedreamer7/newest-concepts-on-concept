import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Marketing Systems | Concepts On Concepts — Get Seen, Get Paid',
  description: 'Positioning, messaging, campaign frameworks, and content strategy that drives demand. Systems, not just posts.',
};

export default function MarketingPage() {
  return (
    <ServicePageTemplate
      current="Marketing Systems"
      title="Get Seen. Get Paid. Systems, Not Just Posts."
      subtitle="We build positioning, message architecture, and campaign frameworks that drive demand without chaos."
      quote="From short-form hooks to conversion paths, every move ties back to revenue."
      sections={[
        {
          title: "Positioning + Messaging",
          bullets: [
            'Offer-market alignment and clear differentiation',
            'Message hierarchy for web, social, and outbound',
            'Core hooks and angles for short-form content',
            'Brand voice consistency across channels',
          ],
        },
        {
          title: "Campaign Structure",
          bullets: [
            'Weekly campaign rhythm and content sequence planning',
            'Frameworks for organic reach and local trust building',
            'Lead magnets and CTA pathways built for action',
            'Optional ad-ready expansion strategy',
          ],
        },
        {
          title: "Execution Support",
          bullets: [
            'Done-with-you or done-for-you rollout options',
            'Content production support from assistant services',
            'Performance review loops and optimization check-ins',
            'Clear momentum plans after launch windows',
          ],
        },
      ]}
      related={[
        { href: '/services/websites', label: 'Website & Digital Presence' },
        { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
        { href: '/services/growth', label: 'Ongoing Growth & Management' },
      ]}
      faqs={[
        {
          q: 'Do you handle strategy only or execution too?',
          a: 'Both. We can plan, produce, and support implementation.',
        },
        {
          q: 'Can this connect to paid ads later?',
          a: 'Yes, the system is designed to scale into ads cleanly.',
        },
        {
          q: 'What if I have no content yet?',
          a: 'We build starter frameworks and production workflows fast.',
        },
      ]}
    />
  );
}
