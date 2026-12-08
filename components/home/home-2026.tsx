'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react';
import { services } from '@/lib/services';
import { perks } from '@/lib/perks';
import { BusinessPackages } from '@/components/business-packages';

const ease = [0.25, 0.1, 0.25, 1.0] as const;

const steps = [
  { number: '01', title: 'Tell us everything', body: 'The goal, the mess, the thing keeping you up at night. Dump it all.' },
  { number: '02', title: 'Lock the plan', body: 'Deliverables, price, and deadline agreed in writing. No surprises later.' },
  { number: '03', title: 'We build it', body: 'You watch it happen. You leave with files, systems, and a next step.' },
];

const audiences = [
  { title: 'Founders', image: '/warehouse-storage-with-inventory-boxes.jpg', text: 'You have the vision. We have the blueprint and the crew.' },
  { title: 'Agencies', image: '/tik-tok-ad-mgmt.png', text: 'White-label horsepower that hits deadlines and never ghosts you.' },
  { title: 'Local businesses', image: '/office.jpg', text: 'Google profile a mess? Website from 2014? We fix the whole front door.' },
  { title: 'Growing teams', image: '/mobile-app-development.png', text: 'Spreadsheets aren\'t a system. We build the one that replaces them.' },
];

const capabilities = [
  { title: 'End-to-End Builds', image: '/gentryconcepts.png', alt: 'Gentry Concepts website with custom branding, cabinet photography, and quote requests', text: 'From backend to branding — your concept becomes code, copy, and conversion.' },
  { title: 'AI-First Tools', image: '/guru-ex.png', alt: 'Guru install intelligence landing page with a focused message and waitlist signup', text: 'We don\'t plug in ChatGPT. We build assistants shaped around how your business actually works.' },
  { title: 'Client Portals & Systems', image: '/dashboard-ex.png', alt: 'Concepts client portal organizing proposals, presentations, brand guidelines, and project deliverables', text: 'Real-time dashboards, auth, storage, and workflows that make you look established.' },
  { title: 'No Cookie-Cutter UX', image: '/websie-1.png', alt: 'ModernSpace cabinet website with an image-led layout and collection browsing', text: 'Every flow gets branded, streamlined, and built around the people using it.' },
];

const testimonials = [
  { quote: 'From zero to $8,000/month in 6 weeks. They built everything — brand, website, booking system, and marketing.', name: 'Sarah Mitchell', business: 'Local Cleaning Pros' },
  { quote: 'Best investment I ever made. My website converts like crazy and I finally have real systems in place.', name: 'Marcus Thompson', business: 'Gulf Coast Home Services' },
  { quote: 'They don\'t ghost. That alone sets them apart. But the quality of work? Next level.', name: 'Jennifer Davis', business: 'Emerald Coast Media' },
];

const quotes = [
  'People pay us to think better.',
  'We automate. You scale.',
  'Don\'t just run a business. Run the damn market.',
];

const quickActions = [
  { title: 'Build my website', desc: 'Custom sites that turn visitors into customers.', href: '/services/websites' },
  { title: 'Market my business', desc: 'Google, social, and content — handled end to end.', href: '/services/marketing' },
  { title: 'Build with AI', desc: 'Assistants and automations around your real workflows.', href: '/services/ai-builds' },
  { title: 'Train custom AI', desc: 'Models and knowledge systems built on your data.', href: '/services/ai-lab' },
  { title: 'Get found locally', desc: 'Local SEO for Florida service businesses.', href: '/services/local-seo' },
  { title: 'Fix my operations', desc: 'Portals, dashboards, and workflows that run themselves.', href: '/services/operations' },
  { title: 'Hire for the day', desc: 'One focused day of execution on your biggest bottleneck.', href: '/services/assistant-services' },
  { title: 'Read the tutorials', desc: 'Practical guides from the blog.', href: '/blog' },
  { title: 'Create an account', desc: 'Sign up and tell us what you need.', href: '/signup' },
];

const gallery = [
  { src: '/brand.jpg', alt: 'Red and pink Concepts branding mood board' },
  { src: '/red-desk.jpg', alt: 'Red desk and coordinated workspace styling' },
  { src: '/red-cup.jpg', alt: 'Red cup in a branded workspace composition' },
  { src: '/red.jpg', alt: 'Red visual direction from the Concepts image collection' },
  { src: '/concepts-on-concepts-pace-fl-showcase-05.jpg', alt: 'Innovative solutions typography on red lockers' },
  { src: '/concepts-on-concepts-pace-fl-showcase-06.jpg', alt: 'Red door with bold orange graphic styling' },
  { src: '/dae-dreamer.png', alt: 'Creative work at a sunlit studio desk' },
  { src: '/dea-dreamin.png', alt: 'Creative studio workspace from the Concepts collection' },
  { src: '/whitewashed.jpg', alt: 'White apparel, stationery, and merchandise brand mockups' },
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const headlineA = ['Your', 'Idea.'];
const headlineB = ['Our', 'Overkill.'];

export function Home2026() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.08]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setQuoteIndex((i) => (i + 1) % quotes.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white text-[#1a1a1a]">
      {/* ── Hero ── */}
      <section className="relative isolate min-h-[88svh] overflow-hidden bg-[#191817] text-white">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ duration: 1.2, ease }} className="absolute inset-0">
            <Image src="/dae-dreamin.jpg" alt="Concepts On Concepts at work" fill priority sizes="100vw" className="object-cover object-top" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/95 via-[#151311]/75 to-[#151311]/25" />
        </motion.div>
        <div className="relative mx-auto flex min-h-[88svh] max-w-7xl -translate-y-12 flex-col justify-center px-6 pb-16 pt-28 md:-translate-y-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease }}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-white/85"
          >
            <Sparkles className="h-4 w-4 text-[#e3bd54]" /> Concepts on Concepts
          </motion.p>
          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[.88] tracking-[-.06em] sm:text-7xl lg:text-[6.6rem]">
            <span className="block">
              {headlineA.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, delay: 1.4 + i * 0.12, ease }}
                  className="mr-[0.22em] inline-block last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block">
              {headlineB.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, delay: 1.65 + i * 0.12, ease }}
                  className={`mr-[0.22em] inline-block last:mr-0 ${word === 'Overkill.' ? 'text-[#f22f46]' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.1, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 md:text-2xl"
          >
            Brand, web, AI, and the systems behind them — scoped tight, priced upfront, built to ship.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.3, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/book" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f22f46] px-7 py-4 font-bold text-white transition hover:bg-[#db2038]">
              Start a Concept <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/15">
              See what we build <ArrowDown className="h-5 w-5" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.5, ease }}
            className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]"
          >
            <span>Brand + web</span><span>Business systems</span><span>Marketing that converts</span><span>Fixed scope, fixed price</span>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.7, ease }}
          className="absolute bottom-0 right-0 hidden w-[36%] max-w-[520px] border-l border-t border-white/15 bg-[#ffffff] p-8 text-[#1a1a1a] lg:block"
        >
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">How we roll</p>
          <p className="mt-3 text-2xl font-black leading-tight">Written scope. Agreed price. A documented handoff your team can actually use.</p>
        </motion.div>
      </section>

      {/* ── We Build for the Bold ── */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">The Idea</p>
            <h2 className="mb-12 text-4xl font-black tracking-tight md:text-6xl">We Build for the Bold</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group h-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">{item.text}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What You Get with Concepts ── */}
      <section className="bg-[#f3f4f6] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">The Build</p>
            <h2 className="mb-4 text-4xl font-black tracking-tight md:text-6xl">What You Get with Concepts</h2>
            <p className="mb-12 max-w-2xl text-lg text-[#1a1a1a]/70">Nothing gets lost between vendors. Every engagement runs on a written scope — deliverables, milestones, pricing, and acceptance criteria defined up front.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {capabilities.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group h-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
                >
                  <div className="relative aspect-[2/1] overflow-hidden border-b border-black/10 bg-[#191817]">
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw" className="object-contain transition duration-500 group-hover:scale-[1.02]" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-2xl font-black text-[#f22f46]">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-[#1a1a1a]/70">{item.text}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERKS ── */}
      <section className="bg-[#191817] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#e3bd54]">Perks</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-[.98] tracking-tight md:text-6xl">Named builds. Real outputs. Zero generic.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">Everything we ship gets a name — because if it doesn&apos;t have a name, it doesn&apos;t have a standard.</p>
            <Link href="/perks" className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[.16em] text-[#e3bd54] transition hover:text-white">See the full lineup <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk, i) => (
              <Reveal key={perk.name} delay={(i % 3) * 0.06}>
                <Link href={perk.href} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#211f1d] p-7 transition hover:border-[#f22f46]/50 hover:bg-[#2a2725]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-black text-[#e3bd54]">{perk.name}</h3>
                    <ArrowRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:translate-x-1 group-hover:text-[#f22f46]" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{perk.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BusinessPackages copy={{
        eyebrow: 'The Launch',
        title: 'Four ways to level up. One crew that ships.',
        intro: 'From first steps to full infrastructure — pick the package that matches where your business is. Every package includes a documented scope and fixed pricing before work begins.',
      }} />

      {/* ── Services ── */}
      <section className="bg-[#191817] px-6 py-20 text-white md:py-28" id="services">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[.22em] text-[#e3bd54]">The Ecosystem</p><h2 className="mt-4 text-4xl font-black leading-none tracking-tight md:text-6xl">Order what you need.<br />We connect the dots.</h2></div>
            <p className="max-w-md text-base leading-relaxed text-white/60">One service or the whole stack — every engagement starts with a written scope covering deliverables, timeline, and price.</p>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group flex min-h-72 flex-col bg-[#211f1d] p-7 transition hover:bg-[#2a2725]">
                <div className="flex items-start justify-between gap-4"><span className="text-xs font-bold tracking-[.18em] text-[#e3bd54]">{String(index + 1).padStart(2, '0')}</span><ArrowRight className="h-5 w-5 text-white/35 transition group-hover:translate-x-1 group-hover:text-[#f22f46]" /></div>
                <h3 className="mt-10 text-2xl font-black leading-tight">{service.current}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">{service.subtitle}</p>
                <span className="mt-auto pt-7 text-xs font-bold uppercase tracking-[.16em] text-[#f22f46]">See what&apos;s inside</span>
              </Link>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#f22f46] p-7 sm:flex-row sm:items-center md:p-9">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-white/70">Need hands on deck?</p><h3 className="mt-2 text-3xl font-black">One focused day of us</h3><p className="mt-2 max-w-2xl text-sm text-white/80">Admin, research, content, setup, outreach — a full day of our attention on your biggest bottleneck.</p></div>
            <Link href="/book?service=assistant-services" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#f22f46]">Build with Us <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* ── Clients That Brag for Us ── */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 text-center">
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Clients That Brag for Us</h2>
            <p className="mt-4 text-lg text-[#1a1a1a]/70">Real results from real businesses — receipts, not promises.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <motion.blockquote
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="h-full rounded-2xl border border-black/10 bg-white p-7 shadow-sm"
                >
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg key={j} viewBox="0 0 20 20" className="h-5 w-5 fill-[#d4af37] text-[#d4af37]"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                    ))}
                  </div>
                  <p className="text-lg italic leading-relaxed text-[#1a1a1a]/80">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-6">
                    <p className="font-bold text-[#1a1a1a]">{t.name}</p>
                    <p className="text-sm text-[#1a1a1a]/60">{t.business}</p>
                  </footer>
                </motion.blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Visual Concepts ── */}
      <section className="bg-[#f3f4f6] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 text-center">
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Visual Concepts</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#1a1a1a]/70">A glimpse into the work — brands, builds, and systems we&apos;ve brought to life.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((image, i) => (
              <Reveal key={image.src} delay={(i % 4) * 0.05} className="aspect-square">
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }} className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-[#f22f46]/0 transition-colors hover:bg-[#f22f46]/20" />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Energy ── */}
      <section className="relative overflow-hidden bg-[#f22f46] px-6 py-20 text-center text-white md:py-28">
        <div className="absolute inset-0 opacity-20">
          <Image src="/concepts_img9.jpg" alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-[#f22f46]/60" />
        </div>
        <Reveal className="relative z-10 mx-auto max-w-4xl">
          <h2 className="text-4xl font-black uppercase sm:text-5xl md:text-6xl">Our Energy?</h2>
          <p className="mx-auto mt-6 max-w-3xl text-xl italic sm:text-2xl">
            Fast. Obsessed. Brutally clean.
            <br className="hidden md:block" />
            Senior-level craft, fixed scopes, documented handoffs — we only build what deserves to last, and what scares your competition.
          </p>
        </Reveal>
      </section>

      {/* ── Process ── */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">How this actually works</p>
            <h2 className="mt-4 text-4xl font-black leading-[.98] tracking-tight md:text-6xl">No discovery theater. Just a plan.</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#1a1a1a]/70">Every project runs on a written statement of work — deliverables, milestones, pricing, and acceptance criteria defined before work begins.</p>
            <Link href="/process" className="mt-7 inline-flex items-center gap-2 font-bold text-[#f22f46]">See the full playbook <ArrowRight className="h-5 w-5" /></Link>
          </Reveal>
          <div className="divide-y divide-[#1a1a1a]/15 border-y border-[#1a1a1a]/15">
            {steps.map((step) => <article key={step.number} className="grid gap-4 py-7 sm:grid-cols-[80px_1fr] sm:gap-7"><span className="text-sm font-black tracking-widest text-[#f22f46]">{step.number}</span><div><h3 className="text-2xl font-black">{step.title}</h3><p className="mt-2 max-w-xl leading-relaxed text-[#1a1a1a]/65">{step.body}</p></div></article>)}
          </div>
        </div>
      </section>

      {/* ── What do you need? ── */}
      <section className="bg-[#f3f4f6] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#f22f46]">Skip the scroll</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">What do you need?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#1a1a1a]/70">Pick a lane and we&apos;ll take it from there — or book a call and we&apos;ll figure it out together.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickActions.map((action, i) => (
              <Reveal key={action.href + action.title} delay={(i % 3) * 0.06}>
                <Link href={action.href} className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#f22f46]/40 hover:shadow-lg">
                  <div>
                    <h3 className="text-lg font-black">{action.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">{action.desc}</p>
                  </div>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#f22f46] transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#191817] px-6 py-20 text-center text-white md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[.22em] text-[#e3bd54]">The Afterburn</p>
            <div className="mx-auto mt-8 min-h-[7rem] max-w-3xl md:min-h-[6rem]">
              <motion.blockquote
                key={quoteIndex}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="text-3xl font-black leading-tight md:text-5xl"
              >
                &ldquo;{quotes[quoteIndex]}&rdquo;
              </motion.blockquote>
              <div className="mt-6 flex justify-center gap-2">
                {quotes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setQuoteIndex(i)}
                    aria-label={`Quote ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${i === quoteIndex ? 'w-8 bg-[#f22f46]' : 'w-1.5 bg-white/30 hover:bg-white/60'}`}
                  />
                ))}
              </div>
            </div>
            <h2 className="mt-6 text-4xl font-black leading-[.98] tracking-tight md:text-6xl">Ready to Build Your Concept?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Let&apos;s turn your vision into reality. A complimentary discovery session to assess your goals, confirm fit, and map a practical next step — no obligation, no pressure.</p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/book" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f22f46] px-8 py-4 text-lg font-bold text-white shadow-xl shadow-[#f22f46]/40 transition hover:bg-[#d42a3f]">
                Start a Concept <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/book?service=assistant-services" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition hover:bg-white/10">
                Build with Us
              </Link>
            </div>
            <p className="mt-8 text-sm text-white/50">Written scope. Agreed price. A handoff you can use. That&apos;s the deal.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
