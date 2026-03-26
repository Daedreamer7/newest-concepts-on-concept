import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Growth & Management | Concepts On Concepts — Post-Launch Support',
  description: 'Ongoing monthly support, optimization, and strategic growth planning. We don\'t disappear after launch.',
};

export default function GrowthPage() {
  return (
    <ServicePageTemplate
      current="Ongoing Growth & Management"
      title="We Don’t Disappear After Launch."
      subtitle="Monthly support keeps your momentum alive with optimization, reporting, and strategic expansion planning."
      quote="Launch is the start line. We stay in the work to compound results."
      sections={[
        {
          title: "Monthly Growth Engine",
          bullets: [
            'Performance reviews across funnel, traffic, and conversion points',
            'Offer, messaging, and page optimization updates',
            'Content and campaign tuning based on response data',
            'Priority roadmap refresh every cycle',
          ],
        },
        {
          title: "Management Layer",
          bullets: [
            'Website updates and maintenance priorities',
            'Operational efficiency checks and bottleneck removal',
            'Cross-service coordination with assistant execution teams',
            'Consistent communication and delivery follow-up',
          ],
        },
        {
          title: "Scale Planning",
          bullets: [
            'Expansion planning for geography or offer lines',
            'Channel testing strategy for sustainable growth',
            'Forecasting inputs for smarter decision-making',
            'Built-in option to increase support depth as needed',
          ],
        },
      ]}
      related={[
        { href: '/services/marketing', label: 'Marketing Systems' },
        { href: '/services/operations', label: 'Operations & Custom Tools' },
        { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
      ]}
      faqs={[
        {
          q: 'Is this only for clients who launched with you?',
          a: 'No. We can step into existing businesses and stabilize momentum.',
        },
        {
          q: 'What does monthly support include?',
          a: 'It includes strategy, optimization, and hands-on implementation support.',
        },
        {
          q: 'How long should I stay on this?',
          a: 'Most clients stay until systems are consistently producing predictable results.',
        },
      ]}
    />
  );
}
