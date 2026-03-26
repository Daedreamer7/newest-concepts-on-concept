import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Operations | Concepts On Concepts — Systems That Run Smooth',
  description: 'CRM setup, automations, dashboards, and workflow design. Make your business run predictably without you.',
};

export default function OperationsPage() {
  return (
    <ServicePageTemplate
      current="Operations & Custom Tools"
      title="Make Your Business Run Smooth — Without You."
      subtitle="We design practical systems for CRM, booking, workflows, automations, and custom dashboards so execution stays predictable."
      quote="Less scrambling, fewer dropped tasks, and clearer visibility across your pipeline."
      sections={[
        {
          title: "Core Operations Setup",
          bullets: [
            'CRM structure built around your real sales flow',
            'Booking and onboarding pathways that reduce friction',
            'Automation logic for reminders, follow-ups, and handoffs',
            'Documentation so your process is repeatable',
          ],
        },
        {
          title: "Custom Tools",
          bullets: [
            'Supabase-powered dashboards for lead and job tracking',
            'Client portal patterns for status visibility',
            'Simple data views for revenue and performance checkpoints',
            'Tailored workflows for your operating model',
          ],
        },
        {
          title: "Operational Coaching",
          bullets: [
            'Hands-on setup support and practical implementation',
            'Team training and usage standards',
            'Iteration windows to remove bottlenecks quickly',
            'Integration with growth and marketing initiatives',
          ],
        },
      ]}
      related={[
        { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
        { href: '/services/websites', label: 'Website & Digital Presence' },
        { href: '/services/growth', label: 'Ongoing Growth & Management' },
      ]}
      faqs={[
        {
          q: 'Can you work with my existing tools?',
          a: 'Yes, we usually optimize your current stack before replacing anything.',
        },
        {
          q: 'Do you build dashboards too?',
          a: 'Yes. We can deliver lightweight dashboards tied to your key metrics.',
        },
        {
          q: 'Will my team get training?',
          a: 'Yes, practical onboarding is included in implementation flows.',
        },
      ]}
    />
  );
}
