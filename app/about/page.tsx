import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Zap, Shield, MapPin, Heart, Users } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { PageSection, SectionHeading } from '@/components/layout/page-section';
import { VideoCard } from '@/components/ui/video-card';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/about" },
  title: 'About — Pace, FL Business Partner',
  description: 'Meet the team behind Concepts On Concepts. Based in Pace, FL — we build businesses, execute daily operations, and never ghost.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#ffffff]">

      <PageHero
        label="About Us"
        title="Not Another Agency. A Business Partner."
        subtitle="Based in Pace, FL. Built for people who are done waiting and ready to own something real."
      />

      {/* Founder */}
      <section className="bg-white py-20">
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
                Concepts On Concepts was born out of frustration with agencies that ghost, freelancers who flake, and systems that never get finished. Our founder wanted something different — a team that builds AND executes.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#1a1a1a]/80">
                From full business builds to flat-rate days of VA power, cleaning, and content — we do the work. Based in Pace, FL, our growing team serves founders and small businesses locally and beyond.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/services" className="btn-lift ripple inline-block rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">
                  See What We Build
                </Link>
                <Link href="/team" className="btn-lift inline-block rounded-full border-2 border-[#f22f46] px-8 py-4 font-bold text-[#f22f46] hover:bg-[#f22f46] hover:text-white transition-all">
                  Meet the Team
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
              { copy: 'Aspiring founders with fire but zero roadmap', img: '/pace-fl-concepts-on-concepts-brand-build-02.jpeg' },
              { copy: 'Side-hustle warriors turning cleaning/home services into income engines', img: '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg' },
              { copy: 'Busy owners drowning in admin, content, or dirty offices', img: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg' },
              { copy: 'Stuck small businesses ready for systems + serious growth', img: '/pace-fl-concepts-on-concepts-local-service-growth-01.jpg' },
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
        <SectionHeading>Why Concepts On Concepts</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: Zap, title: 'We build and execute', desc: 'VA + cleaning included' },
              { Icon: Shield, title: 'Bold systems', desc: 'That run themselves' },
              { Icon: MapPin, title: 'Local in Pace, FL', desc: 'Tools that scale anywhere' },
              { Icon: Heart, title: 'No ghosting guaranteed', desc: 'We stick around' },
              { Icon: Users, title: 'A dedicated team', desc: 'Not a revolving door of freelancers' },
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
          <p className="mt-4 text-lg text-white/60">Pick your path. Both lead to real momentum.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Hire Us For The Day</Link>
          </div>
        </div>
      </PageSection>

    </div>
  );
}
