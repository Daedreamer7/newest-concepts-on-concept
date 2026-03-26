import Link from 'next/link';
import type { ReactNode } from 'react';

export function ServicesPageChrome({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white text-rose-900">
      {children}
    </div>
  );
}

export function ServiceHero({
  title,
  subtitle,
  current,
}: {
  title: string;
  subtitle: string;
  current: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-rose-200/80 bg-linear-to-br from-white via-white to-rose-50">
      <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-[#f22f46]/10 blur-3xl" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-10">
        <div className="mb-8 flex items-center gap-2 text-sm text-rose-700/80">
          <Link href="/services" className="font-medium hover:text-[#f22f46]">
            All Services
          </Link>
          <span>/</span>
          <span>{current}</span>
        </div>
        <h1 className="max-w-4xl text-4xl font-black leading-[0.95] text-[#f22f46] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-rose-900/80">{subtitle}</p>
        <TrustStrip />
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <div className="mt-8 flex flex-wrap gap-3 rounded-2xl border border-rose-200/80 bg-white/55 p-4 text-sm backdrop-blur">
      <span className="rounded-full bg-rose-100 px-3 py-1 font-semibold text-[#f22f46]">No ghosting guaranteed</span>
      <span className="rounded-full bg-rose-100 px-3 py-1">Pace, FL local roots</span>
      <span className="rounded-full bg-rose-100 px-3 py-1">Real execution, real follow-through</span>
    </div>
  );
}

export function FinalDualCta() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-6 pb-20">
      <div className="grid gap-4 rounded-3xl border border-rose-200 bg-white/70 p-6 backdrop-blur md:grid-cols-2">
        <Link
          href="/signup"
          className="rounded-2xl border border-rose-300 bg-[#f22f46] px-6 py-5 text-center text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Full Discovery Call
        </Link>
        <Link
          href="/services/assistant-services"
          className="rounded-2xl border border-rose-300 bg-rose-100 px-6 py-5 text-center text-base font-semibold text-[#f22f46] transition-transform hover:-translate-y-0.5"
        >
          Hire Me For The Day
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
            className="rounded-2xl border border-rose-200 bg-white/65 p-5 text-base font-semibold text-rose-900 transition-all hover:-translate-y-1 hover:border-rose-300"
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
          <details key={item.q} className="rounded-2xl border border-rose-200 bg-white/70 p-5 backdrop-blur">
            <summary className="cursor-pointer list-none text-base font-semibold text-rose-900">
              {item.q}
            </summary>
            <p className="mt-3 text-rose-900/80">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
