import type { Metadata } from 'next';
import { ArrowRight, CheckCircle, MapPin, Zap, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book a Call | Concepts On Concepts — Free Discovery Session',
  description: 'Book a free discovery call with Concepts On Concepts. Zero pressure — get clarity on your business build, launch kit, or execution needs.',
};

export default function SignUpPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f22f46] pt-28 pb-20">
        <div className="absolute inset-0 bg-linear-to-br from-[#f22f46] via-[#f22f46] to-[#d4af37]/30" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <h1 className="headline-font text-4xl font-black text-white sm:text-6xl md:text-7xl">
            Let&apos;s Build Something Real.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
            Free discovery call. Zero pressure. Walk away with clarity — even if we never work together.
          </p>
        </div>
      </section>

      {/* Two Paths */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="headline-font mb-14 text-center text-3xl font-black text-[#1a1a1a] md:text-5xl">Pick Your Path</h2>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Full Build */}
            <div className="rounded-3xl border-2 border-[#f22f46] bg-white p-8 shadow-lg">
              <span className="mb-4 inline-block rounded-full bg-[#f22f46] px-4 py-1.5 text-xs font-bold text-white">MOST POPULAR</span>
              <h3 className="headline-font text-2xl font-black text-[#f22f46]">Full Build Mode</h3>
              <p className="mt-3 text-[#1a1a1a]/70">Complete business creation from idea to launch. Brand, site, systems, marketing — the whole stack.</p>
              <ul className="mt-6 space-y-3">
                {['Free discovery call', 'Custom blueprint within 48hrs', 'Full brand + website + systems', 'Launch + 30-day support', 'No ghosting guaranteed'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#1a1a1a]">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#f22f46]" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-lift ripple mt-8 flex items-center justify-center gap-2 rounded-full bg-[#f22f46] px-6 py-4 font-bold text-white">
                Book Free Discovery Call <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            {/* Instant Mode */}
            <div className="rounded-3xl border-2 border-[#d4af37] bg-white p-8 shadow-lg">
              <span className="mb-4 inline-block rounded-full bg-[#d4af37] px-4 py-1.5 text-xs font-bold text-[#1a1a1a]">INSTANT HELP</span>
              <h3 className="headline-font text-2xl font-black text-[#1a1a1a]">Hire Me For The Day</h3>
              <p className="mt-3 text-[#1a1a1a]/70">Flat-rate execution. One focused day on whatever you need — admin, content, cleaning, setup, research.</p>
              <ul className="mt-6 space-y-3">
                {['Flat daily rate — no surprises', 'Same-week availability', 'VA, cleaning, or content', 'No contracts required', 'Ties into bigger builds'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#1a1a1a]">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-lift mt-8 flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-4 font-bold text-[#1a1a1a]">
                Book a Day Now <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="headline-font mb-12 text-center text-3xl font-black text-[#f22f46] md:text-5xl">What Happens After You Book</h2>
          <div className="space-y-6">
            {[
              { step: '1', title: 'We Talk (Free)', desc: 'Quick call to understand your goals, timeline, and budget. No pitching. Just clarity.' },
              { step: '2', title: 'You Get a Blueprint', desc: 'Within 48 hours — a custom plan with brand direction, site wireframe, and systems map.' },
              { step: '3', title: 'We Build It', desc: 'Execution starts. You review at every milestone. No surprises, no ghosting.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f22f46] text-lg font-black text-white">
                  {item.step}
                </div>
                <div>
                  <h3 className="headline-font text-xl font-bold text-[#1a1a1a]">{item.title}</h3>
                  <p className="mt-1 text-[#1a1a1a]/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 px-6">
          {[
            { Icon: Shield, text: 'No ghosting guaranteed' },
            { Icon: MapPin, text: 'Based in Pace, FL' },
            { Icon: Zap, text: 'Real execution, not decks' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-[#1a1a1a]/70">
              <item.Icon className="h-5 w-5 text-[#f22f46]" />
              <span className="font-semibold">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
