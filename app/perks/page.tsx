import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { PageSection, SectionHeading } from '@/components/layout/page-section';
import { perks } from '@/lib/perks';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/perks" },
  title: 'Perks — Named Builds, Real Outputs',
  description: 'The Peggy Protocol, The Keyholder Terminal, The Vault, The Gentry Suite, The Brainstorm Bar, and The Code Forge. Signature builds from Concepts On Concepts.',
};

const lanes = [
  { title: 'Business Development', desc: 'We don\'t just launch businesses. We weaponize them.' },
  { title: 'Branding & Identity', desc: 'Your brand deserves more than a Canva logo and a dream. We bring the roar.' },
  { title: 'Tech & Automation', desc: 'Your tech stack should stack cash, not crash meetings. Let\'s fix it.' },
  { title: 'AI Assistants', desc: 'Custom AI that knows your business better than your COO.' },
];

export default function PerksPage() {
  return (
    <div className="bg-[#ffffff]">
      <PageHero
        label="Perks"
        title="Your business is good. We make it lethal."
        subtitle="From bold brands to full-blown SaaS systems, we build, launch, and automate the empire you've been dreaming about. No fluff. No templates. Just domination."
        image="/office.jpg"
      />

      {/* Named builds */}
      <section className="bg-[#191817] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.22em] text-[#e3bd54]">The lineup</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black leading-[.98] tracking-tight md:text-6xl">Every build gets a name.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">If it doesn&apos;t have a name, it doesn&apos;t have a standard. These are the systems, portals, and launches we ship — each one built to perform, not to decorate.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => (
              <Link key={perk.name} href={perk.href} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#211f1d] p-7 transition hover:border-[#f22f46]/50 hover:bg-[#2a2725]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-black text-[#e3bd54]">{perk.name}</h3>
                  <ArrowRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:translate-x-1 group-hover:text-[#f22f46]" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{perk.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lanes */}
      <PageSection>
        <SectionHeading>What we do</SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {lanes.map((lane) => (
            <article key={lane.title} className="rounded-2xl border border-[#f22f46]/10 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-black text-[#f22f46]">{lane.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-[#1a1a1a]/70">{lane.desc}</p>
            </article>
          ))}
        </div>
      </PageSection>

      {/* Sign-off */}
      <section className="bg-[#191817] px-6 py-16 text-center text-white">
        <p className="text-2xl font-black italic text-[#e3bd54] md:text-4xl">concepts on concepts — where your idea grows teeth.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book a Consultation</Link>
          <Link href="/services" className="btn-lift rounded-full border-2 border-white/40 px-8 py-4 font-bold text-white hover:bg-white/10">Start a Concept</Link>
        </div>
      </section>
    </div>
  );
}
