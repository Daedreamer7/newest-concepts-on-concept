import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Zap, Shield, MapPin, Heart, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About | Concepts On Concepts — Pace, FL Business Partner',
  description: 'Meet the person behind Concepts On Concepts. Based in Pace, FL — we build businesses, execute daily operations, and never ghost.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f22f46] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-white/70">About Us</p>
          <h1 className="headline-font max-w-3xl text-4xl font-black text-white sm:text-6xl">
            Not Another Agency.<br />A Business Partner.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Based in Pace, FL. Built for people who are done waiting and ready to own something real.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <Image src="/portrait.jpg" alt="Concepts On Concepts founder in Pace Florida" width={800} height={900} className="h-[480px] w-full object-cover" />
            </div>
            <div>
              <h2 className="headline-font text-3xl font-black text-[#f22f46] md:text-5xl">The Person Behind the Brand</h2>
              <p className="mt-6 text-lg leading-relaxed text-[#1a1a1a]/80">
                Concepts On Concepts was built out of frustration with agencies that ghost, freelancers who flake, and systems that never get finished. I wanted something different — a partner who builds AND executes.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#1a1a1a]/80">
                From full business builds to flat-rate days of VA power, cleaning, and content — I do the work. Based in Pace, FL, serving founders and small businesses locally and beyond.
              </p>
              <Link href="/services" className="btn-lift ripple mt-8 inline-block rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">
                See What I Build
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Built for the Doers in 2026</h2>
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
      </section>

      {/* Why Us */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-14 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Why Concepts On Concepts</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: Zap, title: 'We build and execute', desc: 'VA + cleaning included' },
              { Icon: Shield, title: 'Bold systems', desc: 'That run themselves' },
              { Icon: MapPin, title: 'Local in Pace, FL', desc: 'Tools that scale anywhere' },
              { Icon: Heart, title: 'No ghosting guaranteed', desc: 'We stick around' },
              { Icon: Users, title: 'One human partner', desc: 'Instead of 17 freelancers' },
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
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Ready to Work Together?</h2>
          <p className="mt-4 text-lg text-white/60">Pick your path. Both lead to real momentum.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Hire Me For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
