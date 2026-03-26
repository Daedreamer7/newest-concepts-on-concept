import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Process | Concepts On Concepts — From Call to Launch',
  description: 'Five clear steps from discovery call to full launch. No ghosting, no mystery timelines — real momentum for Pace, FL businesses and beyond.',
};

export default function ProcessPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f22f46] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-white/70">How We Work</p>
          <h1 className="headline-font max-w-4xl text-4xl font-black text-white sm:text-6xl">
            No BS Process.<br />Real Momentum.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Five steps from first call to full launch. No ghosting, no mystery timelines, no vanishing acts.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          {[
            { step: '1', title: 'Discovery Call', desc: 'Free, zero pressure. We talk about your goals, timeline, and budget. You leave with clarity — even if we never work together.', duration: 'Day 1' },
            { step: '2', title: 'Custom Blueprint Drop', desc: 'Within 48 hours you get a personalized roadmap: brand direction, site wireframe, systems plan, and marketing strategy all mapped out.', duration: 'Day 2-3' },
            { step: '3', title: 'Build Phase', desc: 'Brand identity, website, systems, offers — we execute everything in the blueprint. You review and approve at every milestone. No surprises.', duration: 'Week 1-3' },
            { step: '4', title: 'Launch + Training', desc: 'Go live with confidence. We walk you through every system, every login, every workflow. You own it all — no vendor lock-in.', duration: 'Week 3-4' },
            { step: '5', title: 'Growth & Support', desc: 'We do not disappear. Ongoing management, VA support, content drops, and cleaning execution available after launch. No ghosting — ever.', duration: 'Ongoing' },
          ].map((item, i) => (
            <div key={i} className={`flex gap-8 ${i > 0 ? 'mt-4' : ''}`}>
              {/* Left: Step number */}
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f22f46] text-xl font-black text-white shadow-lg shadow-[#f22f46]/20">
                  {item.step}
                </div>
                {i < 4 && <div className="mt-2 h-full w-1 rounded-full bg-[#f22f46]/20" />}
              </div>
              {/* Right: Content */}
              <div className="pb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#f22f46]/60">{item.duration}</span>
                <h3 className="headline-font mt-1 text-2xl font-bold text-[#f22f46]">{item.title}</h3>
                <p className="mt-3 max-w-xl text-[#1a1a1a]/80 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What you get */}
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-center text-3xl font-black text-[#f22f46] md:text-5xl">What You Get at Every Step</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Full Transparency', desc: 'Shared project board, milestone reviews, and weekly updates. You always know where things stand.' },
              { title: 'Real Deliverables', desc: 'Not decks and PDFs — actual brand kits, live websites, configured systems, and running campaigns.' },
              { title: 'Your Stuff, Not Ours', desc: 'Every login, every file, every system is yours. No vendor lock-in. Leave whenever — but you won\'t want to.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#f22f46]/10 bg-white p-6 shadow-sm">
                <h3 className="headline-font text-xl font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-3 text-[#1a1a1a]/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f22f46] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Step 1 Starts Here</h2>
          <p className="mt-4 text-lg text-white/80">Free discovery call. Zero pressure. Real clarity.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-white px-8 py-4 font-bold text-[#f22f46]">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full border-2 border-white px-8 py-4 font-bold text-white hover:bg-white hover:text-[#f22f46]">Hire Me For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
