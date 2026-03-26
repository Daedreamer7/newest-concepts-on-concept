import Image from 'next/image';
import type { Metadata } from 'next';
import { ServicePageTemplate } from '../_components/service-page';
import { localSeoImages } from '../_components/location-image-data';

export const metadata: Metadata = {
  title: 'Local SEO | Concepts On Concepts — Dominate Pace, FL Search',
  description: 'GBP optimization, review velocity, citations, and hyper-local pages for Pace, FL service businesses. Turn visibility into clients.',
};

export default function LocalSeoPage() {
  return (
    <>
      <ServicePageTemplate
        current="Local SEO in Pace, FL"
        title="Dominate Local Search in Pace, FL — and Turn Visibility into Paid Clients."
        subtitle="2026-ready Local SEO for service businesses: GBP optimization, review velocity, citation consistency, hyper-local pages, and AI-search visibility across Google, social, and chat assistants."
        quote="No ghosting SEO: practical weekly execution, measurable map-pack growth, and direct booking intent."
        sections={[
          {
            title: 'Google Business Profile Power',
            bullets: [
              'Claim, verify, and fully optimize GBP with complete service categories',
              'Weekly posts, photo/video cadence, and service-level updates',
              'Q&A, messaging, offer setup, and rapid response workflows',
              'Review response process within 24 hours to build trust signals',
            ],
          },
          {
            title: 'Entity + Citation Consistency',
            bullets: [
              'NAP consistency across Google, Apple, Bing, Yelp, and niche directories',
              'Citation cleanup and expansion for Pace, Pensacola, Milton, and nearby zones',
              'Schema support planning for LocalBusiness, Service, and AreaServed',
              'Stronger entity signals for map-pack and AI-answer surface area',
            ],
          },
          {
            title: 'Hyper-Local Content Strategy',
            bullets: [
              'Location-tuned service pages for Pace and surrounding markets',
              'Voice-query and AI-query copy for natural local search behavior',
              'Short-form local discovery strategy tied to GBP and service pages',
              'Internal linking plans that route traffic into high-intent CTAs',
            ],
          },
          {
            title: '30-Day Momentum Sprint',
            bullets: [
              'Week 1: GBP audit + full optimization',
              'Week 2: citation consistency + directory expansion',
              'Week 3: build 3-5 local landing pages for priority offers',
              'Week 4: review velocity campaign + insights tracking loop',
            ],
          },
        ]}
        related={[
          { href: '/services/marketing', label: 'Marketing Systems' },
          { href: '/services/websites', label: 'Website & Digital Presence' },
          { href: '/services/growth', label: 'Ongoing Growth & Management' },
        ]}
        faqs={[
          {
            q: 'How fast can we see movement in local search?',
            a: 'Most businesses start seeing stronger map visibility and query coverage in the first 30-60 days with consistent execution.',
          },
          {
            q: 'Do you only optimize for Pace, FL?',
            a: 'Pace is the anchor, but we can build radius coverage for nearby cities and ZIP clusters.',
          },
          {
            q: 'Can this be bundled with business builds or monthly management?',
            a: 'Yes. Local SEO can be packaged into new builds or ongoing growth support.',
          },
        ]}
      />

      <section className="mx-auto mt-2 w-full max-w-7xl px-6 pb-20">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-[#f22f46]">Pace, FL Proof Gallery</h2>
          <p className="mt-2 text-sm text-rose-900/80">
            Every image below is location-tagged and SEO-labeled for local intent in Pace and nearby Northwest Florida markets.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {localSeoImages.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-2xl border border-rose-200 bg-white/80 p-2 backdrop-blur"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={900}
                height={700}
                className="h-44 w-full rounded-xl object-cover"
              />
              <figcaption className="px-2 pb-1 pt-3 text-xs font-medium text-rose-900/80">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
