import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';

export const metadata: Metadata = {
  title: 'Business Builds | Concepts On Concepts — Idea to Launch',
  description: 'Done-for-you business builds from concept to launch. Brand, website, systems, and marketing — the whole stack built for you.',
};

export default function BusinessBuildsPage() {
  return (
    <ServicePageTemplate
      current="Done-For-You Business Builds"
      title="Hand It Over. We Build the Whole Damn Business."
      subtitle="You bring the idea (or spark). We deliver: brand, website, offer, systems, marketing, and launch plan. Ready to run and get paid."
      quote="Local cleaning service built → $8k/month in 8 weeks."
      sections={[
        {
          title: "Full Brand Identity + Offer Creation",
          bullets: [
            'Complete logo suite, visual direction, and voice guidelines',
            'Offer creation with pricing psychology, bundles, and value ladder',
            'Core color + typography standards with high contrast',
            'Sales assets: business cards, flyers, social templates',
          ],
        },
        {
          title: "Custom Converting Website + SEO",
          bullets: [
            'Mobile-first custom website — no templates, real builds that sell',
            'SEO foundations baked in from day one for local Pace, FL search',
            'Landing pages optimized for conversion and lead capture',
            'Integrated with your CRM, booking, and marketing systems',
          ],
        },
        {
          title: "Marketing Systems + Campaign Frameworks",
          bullets: [
            'TikTok/IG strategy, content calendars, and campaign rollout',
            'Short-form and direct-response channel setup',
            'Viral positioning and messaging that cuts through noise',
            'Ready to scale into paid ads when you are ready',
          ],
        },
        {
          title: "Operations + Systems Setup",
          bullets: [
            'CRM and booking setup with practical automations',
            'Sales handoff workflow, lead follow-up logic, and pipelines',
            'Client onboarding templates and service delivery docs',
            'Simple dashboards to track pipeline and cashflow',
          ],
        },
        {
          title: "Launch Plan + 30-Day Optimization",
          bullets: [
            '5-step process: Discovery → Blueprint → Build → Launch → Growth',
            'Launch sprint with training and handoff at every checkpoint',
            '30-day post-launch optimization sprint included',
            'You own everything — every login, file, and system. No vendor lock-in.',
          ],
        },
      ]}
      related={[
        { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
        { href: '/services/branding', label: 'Branding & Brand Kits' },
        { href: '/services/marketing', label: 'Marketing Systems' },
        { href: '/services/operations', label: 'Operations & Custom Tools' },
      ]}
      faqs={[
        {
          q: 'How quickly can this start?',
          a: 'Most projects kick off within a week after discovery and scope lock. You get a custom blueprint within 48 hours of your call.',
        },
        {
          q: 'Do I need a finished idea first?',
          a: 'No. We take raw ideas and shape them into launch-ready business structures. That is literally the point.',
        },
        {
          q: 'How much does a full build cost?',
          a: 'Every build is custom-quoted after your discovery call. Pricing depends on scope. We are transparent about costs before you commit.',
        },
        {
          q: 'Do you only work in Pace, FL?',
          a: 'Pace is home base, but we build for clients across NW Florida and remotely nationwide.',
        },
        {
          q: 'Can I start smaller and upgrade later?',
          a: 'Absolutely. Many clients start with a brand kit or launch kit, then upgrade to a full build once revenue comes in.',
        },
      ]}
    />
  );
}
