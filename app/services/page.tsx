import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/lib/services';
import { BusinessPackages } from '@/components/business-packages';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/services" },
  title: 'Services — Build, Launch, Run',
  description: 'Explore four Business Solutions packages, Concepts AI Lab, websites, branding, marketing, operations, and ongoing support.',
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      <section className="relative isolate overflow-hidden bg-[#191817] px-6 pb-16 pt-32 text-white md:pb-24" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center top', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-7xl -translate-y-10 md:-translate-y-16">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Services, built around the work</p>
          <div className="mt-5 grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">The right help<br /><span className="text-[#f22f46]">for the next move.</span></h1>
            <div><p className="text-lg leading-relaxed text-white/70">Build your foundation, fix the digital pieces, or get the hands-on help to keep moving. Pick a starting point; we’ll help connect the rest.</p><Link href="/book" className="mt-6 inline-flex items-center gap-2 font-bold text-white underline decoration-[#f22f46] decoration-2 underline-offset-4">Book a Consultation <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      <BusinessPackages />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 className="mb-8 text-3xl font-black">Specialist services and custom projects</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.slug} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/services/${service.slug}`} className="relative block h-56 overflow-hidden">
                <Image src={service.heroImage} alt={service.current} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-black/25 px-3 py-1 text-xs font-bold text-white">{String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                <h2 className="absolute bottom-5 left-5 right-5 text-2xl font-black leading-tight text-white">{service.current}</h2>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="leading-relaxed text-[#1a1a1a]/70">{service.subtitle}</p>
                <ul className="mt-5 space-y-2 text-sm text-[#1a1a1a]/75">
                  {service.sections.slice(0, 3).map((section) => <li key={section.title} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#f22f46]" /><span>{section.title}</span></li>)}
                </ul>
                <Link href={`/services/${service.slug}`} className="mt-7 inline-flex items-center gap-2 font-bold text-[#f22f46]">See what’s included <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f3f4f6] px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">Prefer a clear starting point?</p><h2 className="mt-2 text-3xl font-black">A focused workday, scoped to your list.</h2><p className="mt-2 max-w-2xl text-[#1a1a1a]/70">We agree on the priorities and deliverables before confirming the day.</p></div>
          <Link href="/book?service=assistant-services" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f22f46] px-7 py-4 font-bold text-white">Build with Us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
