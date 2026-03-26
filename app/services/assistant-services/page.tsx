import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Assistant Services | Concepts On Concepts — Flat-Rate Execution',
  description: 'Hire by the day or month. VA support, commercial cleaning, content production, and admin execution in Pace, FL.',
};

export default function AssistantServicesPage() {
  return (
    <ServicePageTemplate
      current="Assistant & Done-For-You Services"
      title="Instant Execution. Flat-Rate or Retainer."
      subtitle="We roll up our sleeves so you can focus on growth. Hire us by the day, hour, or month for direct execution — VA, cleaning, content, or all three."
      quote="Fast turnaround • Local Pace roots • Ties directly into your bigger builds • No ghosting — we deliver and follow up."
      sections={[
        {
          title: "Hire Me For The Day",
          bullets: [
            'Flat daily rate — no surprises, no hidden fees',
            'One full focused day on whatever you need: admin, research, client outreach, setup tasks, content batching, or light cleaning',
            'Delivered same-week when possible',
            'Rapid status handoff so you know exactly what moved',
          ],
        },
        {
          title: "Virtual / Administrative Assistant",
          bullets: [
            'Email and calendar management',
            'Client follow-ups and scheduling',
            'Data entry, research, and document prep',
            'Monthly retainers available for ongoing support',
          ],
        },
        {
          title: "Office & Commercial Cleaning",
          bullets: [
            'Professional deep cleans for offices and commercial spaces',
            'Post-construction or move-in/out cleaning',
            'Recurring office maintenance (Pace, FL and nearby)',
            'Before/after photos always included as proof',
          ],
        },
        {
          title: "Content Services",
          bullets: [
            'Short-form video editing (Reels/TikTok ready)',
            'Caption writing and content calendars',
            'Basic graphics for social media and flyers',
            'Content batching days for maximum output',
          ],
        },
        {
          title: "Retainers & Custom Packages",
          bullets: [
            'Monthly assistant retainers for predictable execution',
            'Custom split packages across ops, cleaning, and content',
            'Built to plug directly into larger builds and launch plans',
            'No ghosting — follow-up and delivery checklists on every job',
          ],
        },
      ]}
      related={[
        { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
        { href: '/services/launch-kits', label: 'Service-Based Launch Kits' },
        { href: '/services/operations', label: 'Operations & Custom Tools' },
        { href: '/services/growth', label: 'Ongoing Growth & Management' },
      ]}
      faqs={[
        {
          q: 'What can be done in one day?',
          a: 'A lot. We scope priority outcomes first, then execute a focused sprint. Admin cleanup, content batching, light cleaning, outreach — all fair game.',
        },
        {
          q: 'Can I convert day work into retainer support?',
          a: 'Yes. Many clients start with a day and roll into a monthly package once they see the value.',
        },
        {
          q: 'Do you provide before/after proof?',
          a: 'Yes, especially for cleaning and visual deliverables. Every job gets delivery checklists and documentation.',
        },
        {
          q: 'Is cleaning available outside Pace?',
          a: 'We cover Pace, Milton, Pensacola, and nearby areas. Ask about your location on the call.',
        },
        {
          q: 'Can this tie into a bigger build?',
          a: 'Absolutely. Many clients hire for a day first, then upgrade into a full business build or launch kit.',
        },
      ]}
    />
  );
}
