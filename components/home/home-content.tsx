'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Target, ArrowRight, Star, CheckCircle, Users, Zap } from 'lucide-react';
import { HomeHero } from '@/components/home/home-hero';
import { VideoCard } from '@/components/ui/video-card';

const services = [
  {
    Icon: Target,
    title: 'BUILD',
    desc: 'Turn raw ideas into real, beautifully branded machines that stand out.',
    img: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg',
    href: '/services/business-builds',
    delay: 0.1,
  },
  {
    Icon: Rocket,
    title: 'LAUNCH',
    desc: 'Fast-launch kits, high-converting websites, and viral-ready marketing.',
    img: '/pace-fl-concepts-on-concepts-business-launch-kit-01.jpg',
    href: '/services/launch-kits',
    delay: 0.2,
  },
  {
    Icon: TrendingUp,
    title: 'RUN',
    desc: 'Relentless daily operations: AI assistants, content, cleaning, and systems that never quit.',
    img: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg',
    href: '/services/assistant-services',
    delay: 0.3,
  },
];

const stats = [
  { value: '1:1', label: 'Direct collaboration' },
  { value: '48 hr', label: 'Typical response window' },
  { value: '1 day', label: 'Focused execution option' },
  { value: '100%', label: 'Clear scope before work' },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    business: 'Pace Cleaning Pros',
    quote: 'From zero to $8,000/month in 6 weeks. They built everything — brand, website, booking system, and marketing.',
    rating: 5,
  },
  {
    name: 'Marcus Thompson',
    business: 'Gulf Coast Home Services',
    quote: 'Best investment I ever made. My website converts like crazy and I finally have real systems in place.',
    rating: 5,
  },
  {
    name: 'Jennifer Davis',
    business: 'Emerald Coast Media',
    quote: 'They don\'t ghost. That alone sets them apart. But the quality of work? Next level.',
    rating: 5,
  },
];

const boldBuilders = [
  { title: 'Founders', image: '/concepts_img1.jpeg', text: 'Big ideas, zero fluff. You need it built right the first time.' },
  { title: 'Agencies', image: '/concepts_img2.jpeg', text: 'White-label partners who move fast and do not break trust.' },
  { title: 'Local Hustlers', image: '/concepts_img3.jpg', text: 'Shop owners, property pros, and service teams ready to automate the chaos.' },
  { title: 'Scaling Teams', image: '/concepts_img4.jpeg', text: 'Your tech is buckling. We rebuild it like it was meant to scale.' },
];

const capabilities = [
  { title: 'End-to-End Builds', image: '/concepts_img5.jpeg', text: 'From backend to branding, your concept becomes code, copy, and conversion.' },
  { title: 'AI-First Tools', image: '/concepts_img6.jpeg', text: 'Practical assistants and automations shaped around the way your business actually works.' },
  { title: 'Client Portals', image: '/concepts_img7.jpeg', text: 'Branded dashboards, auth, storage, and workflows that make your business feel established.' },
  { title: 'No Cookie-Cutter UX', image: '/concepts_img8.jpg', text: 'Every flow gets branded, streamlined, and built around the people using it.' },
];

export function HomeContent() {
  return (
    <div className="overflow-hidden bg-[#ffffff]">
      <HomeHero />

      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#f22f46]">We build for the bold</p>
            <h2 className="headline-font text-4xl font-black tracking-tight text-[#1a1a1a] md:text-6xl">
              Digital problems deserve impossible-to-ignore solutions.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-[#1a1a1a]/70">
              No templates. No compromise. Just pure obsession with making your next move clearer, sharper, and easier to run.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {boldBuilders.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-3xl border border-[#f22f46]/10 bg-[#ffffff] shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-36 overflow-hidden">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-[#f22f46]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#1a1a1a]/70">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Video: Behind the Scenes ── */}
      <section className="bg-[#1a1a1a] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="headline-font text-3xl font-black tracking-tighter text-white md:text-4xl">
              See Us In Action
            </h2>
            <p className="mt-3 text-white/60">Real work. Real results. No fluff.</p>
          </motion.div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <VideoCard
              src="/concepts-on-concepts-team-in-action.mp4"
              title="Team In Action"
              description="Watch how we build businesses from the ground up in Pace, FL"
              autoPlay
              muted
              loop
            />
            <VideoCard
              src="/concepts-on-concepts-services-overview.mp4"
              title="What We Deliver"
              description="A quick look at our business build process"
              autoPlay
              muted
              loop
            />
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#f22f46] py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="headline-font text-4xl font-black text-[#d4af37] md:text-5xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-white/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Big Promise Section ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="headline-font text-5xl font-black tracking-tighter text-[#f22f46] md:text-7xl">
              From Spark to Stack
            </h2>
            <p className="mt-6 text-2xl text-[#1a1a1a]/80 max-w-3xl mx-auto">
              We build it. We launch it. We run it.<br />
              <span className="font-semibold text-[#f22f46]">You own it.</span>
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <Link key={service.title} href={service.href}>
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: service.delay }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={service.img}
                      alt={`${service.title} service by Concepts On Concepts`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
                  </div>

                  <div className="p-8">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f22f46] text-white shadow-lg">
                      <service.Icon className="h-8 w-8" />
                    </div>

                    <h3 className="headline-font mb-4 text-4xl font-black tracking-tighter text-[#f22f46]">
                      {service.title}
                    </h3>

                    <p className="text-lg leading-relaxed text-[#1a1a1a]/80">
                      {service.desc}
                    </p>

                    <div className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#f22f46] group-hover:gap-3 transition-all">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/services"
              className="btn-lift ripple group inline-flex items-center gap-3 rounded-full bg-[#f22f46] px-10 py-5 font-bold text-white hover:bg-[#e0223a] transition-all"
            >
              Explore All Services
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/pricing"
              className="btn-lift inline-flex items-center gap-3 rounded-full border-2 border-[#f22f46] px-10 py-5 font-bold text-[#f22f46] hover:bg-[#f22f46] hover:text-white transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#f22f46]">What we obsess over</p>
              <h2 className="headline-font text-4xl font-black tracking-tight text-[#1a1a1a] md:text-6xl">Your concept becomes code, copy, and conversion.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 font-bold text-[#f22f46]">See the full service menu <ArrowRight className="h-5 w-5" /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {capabilities.map((item) => (
              <article key={item.title} className="grid overflow-hidden rounded-3xl border border-[#f22f46]/10 bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-48">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-black text-[#f22f46]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#1a1a1a]/70">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof / Testimonials Strip ── */}
      <section className="bg-[#ffffff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="headline-font text-4xl font-black tracking-tighter text-[#f22f46] md:text-5xl">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-[#1a1a1a]/70">Real results from real businesses in Pace, FL and beyond</p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Video Testimonial */}
            <VideoCard
              src="/concepts-on-concepts-client-testimonial.mp4"
              title="Sarah from Pace Cleaning Pros"
              description="Watch how Sarah went from zero to $8k/month in 6 weeks"
              autoPlay
              muted
              loop
            />
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-lg"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-[#d4af37] text-[#d4af37]" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-[#1a1a1a]/80 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f22f46] text-sm font-bold text-white">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a1a]">{t.name}</p>
                    <p className="text-sm text-[#1a1a1a]/60">{t.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#f22f46] hover:gap-3 transition-all"
            >
              Read All Testimonials
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Who We Serve ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="headline-font text-4xl font-black tracking-tighter text-[#f22f46] md:text-5xl">
              Built For
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, label: 'First-time founders ready to build something real' },
              { icon: Users, label: 'Service businesses scaling from side hustle to full-time' },
              { icon: Target, label: 'Local businesses in Pace, FL needing systems that work' },
              { icon: CheckCircle, label: 'Owners drowning in admin who need real execution' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-2xl border border-[#f22f46]/10 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f22f46] text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="font-semibold text-[#1a1a1a]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Teaser ── */}
      <section className="bg-[#ffffff] py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="headline-font text-4xl font-black tracking-tighter text-[#f22f46] md:text-5xl">
              Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-[#1a1a1a]/70">No hidden fees. No surprise invoices. Know exactly what you&apos;re investing.</p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { name: 'Day Rate', price: '$497', unit: '/day', desc: 'One focused day of execution', href: '/services/assistant-services' },
              { name: 'Business Build', price: '$9,997', unit: '', desc: 'Complete business from idea to launch', href: '/services/business-builds', featured: true },
              { name: 'Growth Retainer', price: '$1,997', unit: '/mo', desc: 'Ongoing support and optimization', href: '/services/growth' },
            ].map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-3xl p-8 shadow-lg ${tier.featured ? 'bg-[#f22f46] text-white ring-4 ring-[#f22f46]/20' : 'bg-white'}`}
              >
                {tier.featured && (
                  <span className="mb-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider">MOST POPULAR</span>
                )}
                <p className={`text-sm font-bold uppercase tracking-wider ${tier.featured ? 'text-white/70' : 'text-[#f22f46]'}`}>{tier.name}</p>
                <p className={`mt-2 text-4xl font-black ${tier.featured ? 'text-white' : 'text-[#1a1a1a]'}`}>
                  {tier.price}<span className="text-lg font-medium">{tier.unit}</span>
                </p>
                <p className={`mt-2 ${tier.featured ? 'text-white/70' : 'text-[#1a1a1a]/60'}`}>{tier.desc}</p>
                <Link
                  href={tier.href}
                  className={`mt-6 block rounded-full py-3 text-center font-bold transition-all ${
                    tier.featured
                      ? 'bg-white text-[#f22f46] hover:bg-white/90'
                      : 'bg-[#f22f46] text-white hover:bg-[#e0223a]'
                  }`}
                >
                  Learn More
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#f22f46] hover:gap-3 transition-all"
            >
              See All Pricing Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA Section ── */}
      <section className="relative overflow-hidden bg-[#1a1a1a] py-28">
        <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#f22f46_0%,transparent_50%)] opacity-20" />
        
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="headline-font mb-6 text-5xl font-black tracking-tighter text-white md:text-7xl">
              Ready to Stop Side-Hustling<br className="hidden md:block" />
              and Start <span className="text-[#d4af37]">Owning</span>?
            </h2>

            <p className="mx-auto mb-16 max-w-2xl text-xl text-white/70">
              Two powerful paths. Both designed to create real momentum and freedom.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {/* Full Build Mode */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-10 text-left backdrop-blur-xl transition-all hover:border-white/20"
            >
              <div className="mb-8">
                <div className="inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-medium tracking-widest text-white/80">
                  MOST POPULAR
                </div>
              </div>

              <h3 className="headline-font mb-4 text-4xl font-bold text-white">Full Build Mode</h3>
              <p className="mb-10 text-lg text-white/60">
                End-to-end business creation — from idea validation to full launch and branding.
              </p>

              <Link
                href="/book"
                className="btn-lift ripple block w-full rounded-full bg-[#f22f46] py-4 text-center font-bold text-white hover:bg-[#e0223a] transition-all"
              >
                Book Your Free Discovery Call
              </Link>
            </motion.div>

            {/* Instant Mode */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-10 text-left backdrop-blur-xl transition-all hover:border-white/20"
            >
              <h3 className="headline-font mb-4 text-4xl font-bold text-white">Instant Mode</h3>
              <p className="mb-10 text-lg text-white/60">
                Need help today? Get flat-rate execution with fast-turnaround support.
              </p>

              <Link
                href="/services/assistant-services"
                className="btn-lift gold-glow block w-full rounded-full bg-[#d4af37] py-4 text-center font-bold text-[#1a1a1a] hover:bg-[#c9a030] transition-all"
              >
                Hire Us For The Day
              </Link>
            </motion.div>
          </div>

          <p className="mt-12 text-sm text-white/50">
            No long contracts. No fluff. Just momentum.
          </p>
        </div>
      </section>
    </div>
  );
}
