import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, Star } from 'lucide-react';
import { JsonLd, localBusinessSchema } from '@/lib/schema';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/local" },
  title: 'Florida Business Services',
  description: 'Your local business partner in Florida. Business builds, commercial cleaning, websites, and marketing for Northwest Florida.',
};

const nearbyAreas = [
  'Milton', 'Pensacola', 'Gulf Breeze', 'Navarre',
  'Cantonment', 'Jay', 'Crestview', 'Fort Walton Beach', 'Perdido Key',
];

export default function LocalPage() {
  return (
    <div className="bg-[#ffffff]">
      <JsonLd data={localBusinessSchema()} />

      <PageHero
        label="Florida"
        title="Your Local Business Partner in Florida."
        subtitle="We live here. We build here. From business creation to office cleaning — real execution by real people in your community."
      >
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/book" className="btn-lift ripple rounded-full bg-white px-8 py-4 font-bold text-[#f22f46]">Book Free Discovery Call</Link>
          <Link href="/services" className="btn-lift rounded-full border-2 border-white px-8 py-4 font-bold text-white hover:bg-white hover:text-[#f22f46]">View Services</Link>
        </div>
      </PageHero>

      {/* Why Local Matters */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-14 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Why Local Matters in 2026</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'We Show Up', desc: 'Not a remote-only agency. We clean your office, sit at your table, and build alongside you.' },
              { title: 'Local SEO Built In', desc: 'Every site and service we build is optimized for Northwest Florida searches, including Milton and Pensacola.' },
              { title: 'Community Reputation', desc: 'Our name is on the line locally. That means no ghosting, no half-builds, no excuses.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#f22f46]/10 bg-white p-6 shadow-sm">
                <h3 className="headline-font text-xl font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-3 text-[#1a1a1a]/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services for Local Businesses */}
      <section className="bg-[#ffffff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-3xl font-black text-[#f22f46] md:text-5xl">What We Do for Florida Businesses</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Full Business Builds', desc: 'Idea to launch — brand, site, systems, marketing', href: '/services/business-builds' },
              { title: 'Commercial Cleaning', desc: 'Offices, post-construction, recurring maintenance', href: '/services/assistant-services' },
              { title: 'Websites That Convert', desc: 'Mobile-first, SEO-optimized, built for local search', href: '/services/websites' },
              { title: 'Local SEO & Maps', desc: 'GBP optimization, citations, local landing pages', href: '/services/local-seo' },
              { title: 'Marketing Systems', desc: 'Campaigns, social strategy, and lead generation', href: '/services/marketing' },
              { title: 'Hire Us For The Day', desc: 'Flat-rate VA, cleaning, content, or admin help', href: '/services/assistant-services' },
            ].map((service) => (
              <Link key={service.title} href={service.href} className="group rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <h3 className="headline-font text-lg font-bold text-[#f22f46] group-hover:underline">{service.title}</h3>
                <p className="mt-2 text-sm text-[#1a1a1a]/70">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local Proof Gallery */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-3xl font-black text-[#f22f46] md:text-5xl">Florida Project Photos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg', caption: 'Commercial cleaning in Florida' },
              { src: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg', caption: 'Brand build for local business' },
              { src: '/pace-fl-concepts-on-concepts-office-cleaning-before-after-01.jpeg', caption: 'Office before/after' },
              { src: '/pace-fl-concepts-on-concepts-content-production-01.jpeg', caption: 'Content for Florida client' },
            ].map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-2xl border border-[#f22f46]/10 bg-white shadow-sm">
                <Image src={img.src} alt={img.caption} width={720} height={540} className="h-44 w-full object-cover" />
                <figcaption className="px-4 py-3 text-sm font-semibold text-[#1a1a1a]/70">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Served */}
      <section className="bg-[#f22f46] py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="headline-font mb-8 text-3xl font-black text-white md:text-5xl">Areas We Serve</h2>
          <p className="mb-10 text-white/80">Based in Florida. Serving all of Northwest Florida.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {nearbyAreas.map((area) => (
              <span key={area} className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold text-white backdrop-blur">
                <MapPin className="mr-1 inline h-3.5 w-3.5" />{area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Star className="mx-auto mb-4 h-8 w-8 text-[#d4af37]" />
          <blockquote className="text-xl font-medium leading-relaxed text-[#1a1a1a]/80 italic">
            &ldquo;Finally someone local who actually does the work. Built my brand, cleaned my office, and set up my systems — all in the same month. No ghosting.&rdquo;
          </blockquote>
          <p className="mt-4 font-bold text-[#f22f46]">— Local business owner, Florida</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Ready to Build Locally?</h2>
          <p className="mt-4 text-lg text-white/60">Let&apos;s talk about what your Florida business needs.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Hire Us For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
