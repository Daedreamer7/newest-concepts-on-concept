import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { services } from '@/lib/services';
import { BusinessPackages } from '@/components/business-packages';

const steps = [
  { number: '01', title: 'Get clear', body: 'Tell us what you are building, fixing, or trying to get off your plate.' },
  { number: '02', title: 'Set the scope', body: 'We agree on deliverables, timing, price, and what success looks like before work starts.' },
  { number: '03', title: 'Make it real', body: 'We do the work, share progress, and hand over the files, systems, and next steps.' },
];

export function Home2026() {
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      <section className="relative isolate min-h-[88svh] overflow-hidden bg-[#191817] text-white">
        <Image src="/concepts-on-concepts-brand-hero-pace-fl.jpg" alt="Concepts On Concepts at work in Florida" fill priority sizes="100vw" className="object-cover object-top opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/95 via-[#151311]/75 to-[#151311]/25" />
        <div className="relative mx-auto flex min-h-[88svh] max-w-7xl -translate-y-12 flex-col justify-center px-6 pb-16 pt-28 md:-translate-y-20">
          <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-white/85">
            <Sparkles className="h-4 w-4 text-[#e3bd54]" /> Working everywhere
          </p>
          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[.88] tracking-[-.06em] sm:text-7xl lg:text-[6.6rem]">
            Build the thing.<br /><span className="text-[#f22f46]">Make it work.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 md:text-2xl">
            Brand. AI. Data. Systems. The moving parts, working together.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/book" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f22f46] px-7 py-4 font-bold text-white transition hover:bg-[#db2038]">
              Tell us what you need <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/15">
              See how we can help <ArrowDown className="h-5 w-5" />
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
            <span>Brand + web</span><span>Business systems</span><span>Marketing</span>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[36%] max-w-[520px] border-l border-t border-white/15 bg-[#ffffff] p-8 text-[#1a1a1a] lg:block">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">The way we work</p>
          <p className="mt-3 text-2xl font-black leading-tight">Clear scope. Real execution. A handoff you can use.</p>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] bg-[#171717] sm:min-h-[440px]">
            <Image src="/concepts-workflow-visual.png" alt="A hands-on view of business systems, planning, and workflow tools" fill sizes="(max-width: 1024px) 100vw, 54vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[.16em] text-[#f22f46]">The work behind the win</span>
          </div>
          <div className="lg:pl-6">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">Ideas into working parts</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[.98] tracking-tight md:text-6xl">One connected system. Built around your business.</h2>
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
              {[
                { n: '01', label: 'Shape', detail: 'Brand + offer' },
                { n: '02', label: 'Connect', detail: 'Web + workflow' },
                { n: '03', label: 'Run', detail: 'Launch + growth' },
              ].map((step, index) => <div key={step.n} className="relative rounded-2xl border border-black/10 bg-white p-3 shadow-sm sm:p-5">
                <span className="text-[10px] font-black tracking-widest text-[#f22f46] sm:text-xs">{step.n}</span>
                <h3 className="mt-3 text-base font-black sm:text-xl">{step.label}</h3>
                <p className="mt-1 text-[11px] leading-snug text-black/55 sm:text-sm">{step.detail}</p>
                {index < 2 && <ArrowRight className="absolute -right-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full bg-[#f22f46] p-1 text-white sm:-right-4 sm:h-7 sm:w-7 sm:p-1.5" />}
              </div>)}
            </div>
            <Link href="/process" className="mt-7 inline-flex items-center gap-2 font-bold text-[#f22f46]">See how it comes together <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f22f46] px-6 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm font-bold uppercase tracking-[.16em]">Big idea, messy middle, or one thing that needs doing?</p>
          <Link href="/book" className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">Start with a conversation <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 border-b border-[#1a1a1a]/15 pb-12 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">Good work for ambitious people</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-black leading-[.98] tracking-tight md:text-6xl">You bring the ambition.<br />We bring the build muscle.</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#1a1a1a]/70">For founders getting started, local businesses ready to grow, and teams that need the right digital and operational pieces to click together.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Founders', image: '/concepts_img1.jpeg', text: 'Big ideas, zero fluff. Get the foundations built with a clear path to launch.' },
              { title: 'Agencies', image: '/concepts_img2.jpeg', text: 'Extra creative and technical horsepower for work that needs to ship.' },
              { title: 'Local businesses', image: '/concepts_img3.jpg', text: 'Make your online presence and day-to-day operations pull in the same direction.' },
              { title: 'Growing teams', image: '/concepts_img4.jpeg', text: 'Replace brittle workflows with tools and processes your team can actually use.' },
            ].map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="relative h-40 overflow-hidden"><Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-5"><h3 className="text-xl font-black">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BusinessPackages />

      <section className="bg-[#191817] px-6 py-20 text-white md:py-28" id="services">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[.22em] text-[#e3bd54]">The whole menu</p><h2 className="mt-4 text-4xl font-black leading-none tracking-tight md:text-6xl">Pick the piece you need.<br />We’ll connect the dots.</h2></div>
            <p className="max-w-md text-base leading-relaxed text-white/60">Start with one service or bring us the whole puzzle. We’ll shape the scope around your actual priorities.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group flex min-h-72 flex-col bg-[#211f1d] p-7 transition hover:bg-[#2a2725]">
                <div className="flex items-start justify-between gap-4"><span className="text-xs font-bold tracking-[.18em] text-[#e3bd54]">{String(index + 1).padStart(2, '0')}</span><ArrowRight className="h-5 w-5 text-white/35 transition group-hover:translate-x-1 group-hover:text-[#f22f46]" /></div>
                <h3 className="mt-10 text-2xl font-black leading-tight">{service.current}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">{service.subtitle}</p>
                <span className="mt-auto pt-7 text-xs font-bold uppercase tracking-[.16em] text-[#f22f46]">Explore service</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#f22f46] p-7 sm:flex-row sm:items-center md:p-9">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-white/70">Need hands-on help?</p><h3 className="mt-2 text-3xl font-black">Hire us for a focused day · $497</h3><p className="mt-2 max-w-2xl text-sm text-white/80">Admin, research, content batching, setup, outreach preparation, or another agreed priority.</p></div>
            <Link href="/book?service=assistant-services" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#f22f46]">Request a day <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">No mystery process</p>
            <h2 className="mt-4 text-4xl font-black leading-[.98] tracking-tight md:text-6xl">Good work starts with clear expectations.</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#1a1a1a]/70">You’ll know what we’re doing, what it costs, what we need from you, and what happens next before the build begins.</p>
            <Link href="/process" className="mt-7 inline-flex items-center gap-2 font-bold text-[#f22f46]">See how we work <ArrowRight className="h-5 w-5" /></Link>
          </div>
          <div className="divide-y divide-[#1a1a1a]/15 border-y border-[#1a1a1a]/15">
            {steps.map((step) => <article key={step.number} className="grid gap-4 py-7 sm:grid-cols-[80px_1fr] sm:gap-7"><span className="text-sm font-black tracking-widest text-[#f22f46]">{step.number}</span><div><h3 className="text-2xl font-black">{step.title}</h3><p className="mt-2 max-w-xl leading-relaxed text-[#1a1a1a]/65">{step.body}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f3f4f6] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_.8fr] md:items-center">
          <div><p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">One useful first move</p><h2 className="mt-4 max-w-3xl text-4xl font-black leading-[.98] tracking-tight md:text-6xl">Bring us the messy version. We’ll help find the next move.</h2><p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#1a1a1a]/70">A free discovery conversation to understand your goals, decide whether we fit, and identify a practical next step. We’ll confirm scheduling personally.</p><Link href="/book" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f22f46] px-7 py-4 font-bold text-white transition hover:bg-[#db2038]">Start a conversation <ArrowRight className="h-5 w-5" /></Link></div>
          <div className="relative min-h-72 overflow-hidden rounded-3xl bg-[#191817] md:min-h-[420px]"><Image src="/concepts-business-flow.png" alt="A connected visual map of brand, website, booking, marketing, and growth systems" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" /><p className="absolute bottom-6 left-6 max-w-xs text-2xl font-black text-white">“Make the work make sense.”</p></div>
        </div>
      </section>
    </div>
  );
}
