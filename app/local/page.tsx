import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Local | Concepts On Concepts — Pace, FL Business Services',
  description: 'Your local business partner in Pace, FL. Business builds, commercial cleaning, websites, and marketing for Northwest Florida.',
};

const nearbyAreas = [
  'Pace', 'Milton', 'Pensacola', 'Gulf Breeze', 'Navarre',
  'Cantonment', 'Jay', 'Crestview', 'Fort Walton Beach', 'Perdido Key',
];

export default function LocalPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero with local photo */}
      <section className="relative overflow-hidden pt-28 pb-20">
        <Image src="/pace-fl-concepts-on-concepts-team-in-action-01.jpg" alt="Concepts On Concepts serving Pace Florida businesses" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f22f46]/90 via-[#f22f46]/80 to-[#1a1a1a]/70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-bold uppercase tracking-widest">Pace, Florida</span>
          </div>
          <h1 className="headline-font mt-4 max-w-4xl text-4xl font-black text-white sm:text-6xl">
            Your Local Business Partner<br />in Pace, FL.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            We live here. We build here. From business creation to office cleaning — real execution by real people in your community.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-white px-8 py-4 font-bold text-[#f22f46]">Book Free Discovery Call</Link>
            <Link href="/services" className="btn-lift rounded-full border-2 border-white px-8 py-4 font-bold text-white hover:bg-white hover:text-[#f22f46]">View Services</Link>
          </div>
        </div>
      </section>

      {/* Why Local Matters */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-14 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Why Local Matters in 2026</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'We Show Up', desc: 'Not a remote-only agency. We clean your office, sit at your table, and build alongside you.' },
              { title: 'Local SEO Built In', desc: 'Every site and service we build is optimized for Pace, Milton, Pensacola, and NW Florida searches.' },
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
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-3xl font-black text-[#f22f46] md:text-5xl">What We Do for Pace Businesses</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Full Business Builds', desc: 'Idea to launch — brand, site, systems, marketing', href: '/services/business-builds' },
              { title: 'Commercial Cleaning', desc: 'Offices, post-construction, recurring maintenance', href: '/services/assistant-services' },
              { title: 'Websites That Convert', desc: 'Mobile-first, SEO-optimized, built for local search', href: '/services/websites' },
              { title: 'Local SEO & Maps', desc: 'GBP optimization, citations, local landing pages', href: '/services/local-seo' },
              { title: 'Marketing Systems', desc: 'Campaigns, social strategy, and lead generation', href: '/services/marketing' },
              { title: 'Hire Me For The Day', desc: 'Flat-rate VA, cleaning, content, or admin help', href: '/services/assistant-services' },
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
          <h2 className="headline-font mb-12 text-3xl font-black text-[#f22f46] md:text-5xl">Pace, FL Project Photos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg', caption: 'Commercial cleaning in Pace' },
              { src: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg', caption: 'Brand build for local business' },
              { src: '/pace-fl-concepts-on-concepts-office-cleaning-before-after-01.jpeg', caption: 'Office before/after' },
              { src: '/pace-fl-concepts-on-concepts-content-production-01.jpeg', caption: 'Content for Pace client' },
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
          <p className="mb-10 text-white/80">Based in Pace. Serving all of Northwest Florida.</p>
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
          <p className="mt-4 font-bold text-[#f22f46]">— Local business owner, Pace FL</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Ready to Build Locally?</h2>
          <p className="mt-4 text-lg text-white/60">Let&apos;s talk about what your Pace business needs.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Hire Me For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
