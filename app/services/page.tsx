import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { localSeoImages } from './_components/location-image-data';
import { FinalDualCta, ServiceHero } from './_components/service-shell';

export const metadata: Metadata = {
  title: 'Services | Concepts On Concepts — Build, Launch, Run',
  description: 'Full business builds, launch kits, branding, websites, marketing systems, VA services, and commercial cleaning in Pace, FL and beyond.',
};

const serviceCards = [
  {
    href: '/services/business-builds',
    title: 'Done-For-You Business Builds',
    body: 'Flagship buildout from concept to launch-ready brand, site, systems, and growth plan.',
    featured: false,
  },
  {
    href: '/services/assistant-services',
    title: 'Assistant & Execution Services',
    body: 'Flat-rate day support, assistant retainers, cleaning execution, and content output that ships.',
    featured: true,
  },
  {
    href: '/services/launch-kits',
    title: 'Service-Based Launch Kits',
    body: 'Fast-cash launch systems for cleaning and local home-service offers in weeks, not months.',
    featured: false,
  },
  {
    href: '/services/branding',
    title: 'Branding & Brand Kits',
    body: 'Premium identity and sales assets that remove the side-hustle look from day one.',
    featured: false,
  },
  {
    href: '/services/websites',
    title: 'Website & Digital Presence',
    body: 'Mobile-first custom websites built to convert and tied directly into your systems.',
    featured: false,
  },
  {
    href: '/services/marketing',
    title: 'Marketing Systems',
    body: 'Positioning, messaging, campaign structure, and repeatable channels that drive pipeline.',
    featured: false,
  },
  {
    href: '/services/local-seo',
    title: 'Local SEO & Maps Growth',
    body: 'GBP optimization, reviews, citations, and hyper-local pages that convert Pace-area visibility into booked clients.',
    featured: false,
  },
  {
    href: '/services/operations',
    title: 'Operations & Custom Tools',
    body: 'CRM setup, automations, portals, and dashboards that reduce chaos and speed execution.',
    featured: false,
  },
  {
    href: '/services/growth',
    title: 'Ongoing Growth & Management',
    body: 'Post-launch management and optimization so momentum does not die after go-live.',
    featured: false,
  },
];

export default function ServicesOverviewPage() {
  return (
    <>
      <ServiceHero
        current="Services"
        title="Pick Your Momentum. We Build Businesses — And Execute the Daily Grind."
        subtitle="From full builds to flat-rate days of VA power, cleaning, or content drops. No ghosting. Just results."
      />

      <section className="mx-auto mt-14 w-full max-w-7xl px-6">
        <div className="grid auto-rows-[1fr] gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceCards.map((card, index) => (
            <article
              key={card.title}
              className={`rounded-3xl border p-6 backdrop-blur transition-transform hover:-translate-y-1 ${
                card.featured
                  ? 'border-rose-300 bg-rose-100/70 md:row-span-2'
                  : index % 3 === 0
                    ? 'border-rose-200 bg-white/70 md:row-span-2'
                    : 'border-rose-200 bg-white/70'
              }`}
            >
              {card.featured ? (
                <span className="mb-4 inline-block rounded-full bg-[#f22f46] px-3 py-1 text-xs font-semibold text-white">
                  Instant Help Available
                </span>
              ) : null}
              <h2 className="text-2xl font-black leading-tight text-[#f22f46]">{card.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-rose-900/80">{card.body}</p>
              <Link
                href={card.href}
                className="mt-6 inline-flex rounded-full border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-[#f22f46]"
              >
                Explore
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-7xl px-6">
        <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-7 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-wider text-rose-700">New for 2026</p>
          <h2 className="mt-2 text-2xl font-black text-[#f22f46]">Local SEO in Pace, FL</h2>
          <p className="mt-3 text-sm leading-relaxed text-rose-900/80">
            We optimize your Google Business Profile, review flow, citations, and local landing pages so searchers in
            Pace, Pensacola, Milton, Gulf Breeze, Navarre, and Cantonment find you first.
          </p>
          <Link
            href="/services/local-seo"
            className="mt-5 inline-flex rounded-full border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-[#f22f46]"
          >
            Explore Local SEO
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-7xl px-6">
        <div className="rounded-3xl border border-rose-200 bg-white/75 p-7 backdrop-blur">
          <p className="text-base text-rose-900/80">Need help today?</p>
          <h2 className="mt-2 text-2xl font-black text-[#f22f46]">Hire Me For The Day – Flat Rate</h2>
          <p className="mt-3 text-sm text-rose-900/80">
            Virtual Assistant • Office Cleaning • Content Packs
          </p>
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-7xl px-6">
        <h2 className="text-2xl font-black text-[#f22f46]">Local Work Snapshot</h2>
        <p className="mt-2 text-sm text-rose-900/80">
          Location-optimized media from Pace, FL projects used for Local SEO and trust-building.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {localSeoImages.slice(0, 4).map((image) => (
            <figure key={image.src} className="rounded-2xl border border-rose-200 bg-white/80 p-2">
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={540}
                className="h-36 w-full rounded-xl object-cover"
              />
              <figcaption className="px-1 pb-1 pt-2 text-xs font-medium text-rose-900/80">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-7xl px-6">
        <div className="grid gap-4 rounded-3xl border border-rose-200 bg-white/70 p-6 backdrop-blur md:grid-cols-2">
          <Link
            href="/signup"
            className="rounded-2xl border border-rose-300 bg-[#f22f46] px-6 py-5 text-center text-base font-semibold text-white"
          >
            Book Free Discovery Call
          </Link>
          <Link
            href="/services/assistant-services"
            className="rounded-2xl border border-rose-300 bg-rose-100 px-6 py-5 text-center text-base font-semibold text-[#f22f46]"
          >
            Start With a Day
          </Link>
        </div>
      </section>

      <FinalDualCta />
    </>
  );
}
