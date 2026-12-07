import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function ServicesPageChrome({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      {children}
    </div>
  );
}

export function ServiceHero({
  title,
  subtitle,
  current,
  heroImage,
}: {
  title: string;
  subtitle: string;
  current: string;
  heroImage?: string;
}) {
  return (
    <section className="relative isolate min-h-[68vh] overflow-hidden bg-[#191817] text-white">
      <Image src={heroImage || '/concepts-on-concepts-brand-hero-pace-fl.jpg'} alt="" fill priority sizes="100vw" className="object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/80 via-[#101010]/55 to-[#101010]/30" />
      <div className="relative mx-auto w-full max-w-7xl -translate-y-6 px-6 pb-14 pt-32 md:-translate-y-8 md:pb-20">
        <div className="mb-10 flex items-center gap-2 text-sm text-white/55">
          <Link href="/services" className="font-medium hover:text-white">
            All Services
          </Link>
          <span>/</span>
          <span>{current}</span>
        </div>
        <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Concepts On Concepts · {current}</p>
        <h1 className="mt-5 max-w-5xl text-4xl font-black uppercase leading-[.94] tracking-[-.04em] text-white sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75 md:text-xl">{subtitle}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/book" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f22f46] px-6 py-3.5 font-bold text-white">Talk through this service <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/pricing" className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-bold text-white">How pricing works</Link>
        </div>
        <TrustStrip />
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <div className="mt-9 flex flex-wrap gap-3 text-xs font-semibold text-white/65">
      <span className="rounded-full border border-white/15 bg-black/15 px-3 py-2">Scope agreed before work</span>
      <span className="rounded-full border border-white/15 bg-black/15 px-3 py-2">Florida based</span>
      <span className="rounded-full border border-white/15 bg-black/15 px-3 py-2">Clear files and handoff</span>
    </div>
  );
}

export function FinalDualCta() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-6 pb-20">
      <div className="grid gap-4 rounded-3xl border border-[#f22f46]/10 bg-white/70 p-6 backdrop-blur md:grid-cols-2">
        <Link
          href="/book"
          className="rounded-2xl bg-[#f22f46] px-6 py-5 text-center text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Request a Discovery Call
        </Link>
        <Link
          href="/services/assistant-services"
          className="rounded-2xl border border-[#f22f46]/20 bg-[#ffffff] px-6 py-5 text-center text-base font-semibold text-[#f22f46] transition-transform hover:-translate-y-0.5"
        >
          Hire Us For The Day — $497
        </Link>
      </div>
    </section>
  );
}

export function RelatedServices({
  links,
}: {
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <section className="mx-auto mt-16 w-full max-w-7xl px-6">
      <h2 className="text-2xl font-black text-[#f22f46]">Related services</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-[#f22f46]/10 bg-white p-5 text-base font-semibold text-[#1a1a1a] transition-all hover:-translate-y-1 hover:border-[#f22f46]/30"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FaqAccordion({
  items,
}: {
  items: Array<{ q: string; a: string }>;
}) {
  return (
    <section className="mx-auto mt-16 w-full max-w-7xl px-6">
      <h2 className="text-2xl font-black text-[#f22f46]">FAQs</h2>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <details key={item.q} className="rounded-2xl border border-[#f22f46]/10 bg-white p-5 backdrop-blur">
            <summary className="cursor-pointer list-none text-base font-semibold text-[#1a1a1a]">
              {item.q}
            </summary>
            <p className="mt-3 text-[#1a1a1a]/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
