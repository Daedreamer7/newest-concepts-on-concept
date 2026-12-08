import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, TrendingUp, Palette, Bot, Code2, LayoutDashboard } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { PageSection, SectionHeading } from '@/components/layout/page-section';
import { VideoCard } from '@/components/ui/video-card';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/about" },
  title: 'About — Florida Business Partner',
  description: 'Meet the team behind Concepts On Concepts. Based in Florida — we build businesses, execute daily operations, and never ghost.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#ffffff]">

      <PageHero
        label="About Us"
        title="Not Another Agency. A Business Partner."
        subtitle="We build the thing AND stay to run it. Florida-based, remote-friendly, allergic to ghosting."
        image="/red-desk.jpg"
      />

      {/* Founder */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <VideoCard
              src="/concepts-on-concepts-brand-story.mp4"
              title="Our Story"
              description="How Concepts On Concepts was born from frustration with agencies that ghost"
              className="shadow-xl"
              autoPlay
              muted
              loop
            />
            <div>
              <h2 className="headline-font text-3xl font-black text-[#f22f46] md:text-5xl">How It Started</h2>
              <p className="mt-6 text-lg leading-relaxed text-[#1a1a1a]/80">
                Concepts On Concepts exists because agencies ghost, freelancers flake, and projects die in the handoff. So we do both halves: we build it, then we run it — and we don&apos;t stop until it&apos;s working.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#1a1a1a]/80">
                Brand, website, systems, marketing — plus the daily execution most shops won&apos;t touch. One team. No finger-pointing. Based in Florida, working with founders and small businesses everywhere.
              </p>
              <div className="mt-8">
                <Link href="/services" className="btn-lift ripple inline-block rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">
                  See What We Build
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <PageSection>
        <div>
          <SectionHeading>Built for the Doers in 2026</SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { copy: 'Aspiring founders with fire but zero roadmap', img: '/warehouse-storage-with-inventory-boxes.jpg' },
              { copy: 'Side-hustle warriors turning services into income engines', img: '/tik-tok-ad-mgmt.png' },
              { copy: 'Busy owners drowning in admin, content, or operations', img: '/mobile-app-development.png' },
              { copy: 'Stuck small businesses ready for systems + serious growth', img: '/dea-dreamin.png' },
            ].map((item) => (
              <div key={item.copy} className="group overflow-hidden rounded-2xl bg-white p-4 shadow-md transition-all hover:shadow-lg">
                <div className="mb-4 overflow-hidden rounded-xl">
                  <Image src={item.img} alt={item.copy} width={480} height={320} className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <p className="text-base font-semibold text-[#1a1a1a]">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </PageSection>

      {/* Why Us */}
      <PageSection bg="white">
        <SectionHeading>Why Us?</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: MapPin, title: 'Local when it matters.', desc: 'Global when you scale.' },
              { Icon: TrendingUp, title: 'Built to grow.', desc: 'Not just launch.' },
              { Icon: Palette, title: 'Branding That Hits', desc: 'Identity systems people remember and trust.' },
              { Icon: Bot, title: 'AI That Works', desc: 'Practical assistants and automations, not gimmicks.' },
              { Icon: Code2, title: 'Code That Stacks Revenue', desc: 'Websites and platforms engineered to convert.' },
              { Icon: LayoutDashboard, title: 'Dashboards & Platforms', desc: 'Everything else you wish you had — connected.' },
            ].map((item) => (
              <div key={item.title} className="group rounded-2xl border border-[#f22f46]/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f22f46] text-white transition-transform group-hover:scale-110">
                  <item.Icon className="h-6 w-6" />
                </div>
                <h3 className="headline-font text-xl font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-1 text-[#1a1a1a]/70">{item.desc}</p>
              </div>
            ))}
          </div>
      </PageSection>

      {/* CTA */}
      <PageSection bg="dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Ready to Work Together?</h2>
          <p className="mt-4 text-lg text-white/60">Tell us the messy part. We&apos;ll bring the plan — and the crew to run it.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book a Consultation</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Build with Us</Link>
          </div>
        </div>
      </PageSection>

    </div>
  );
}
