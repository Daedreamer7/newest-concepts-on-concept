'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Target } from 'lucide-react';
import { HomeHero } from '@/components/home/home-hero';

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#f7f3e3]">
      <HomeHero />

      {/* ── Big Promise ── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center">
            <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl">From Spark to Stack</h2>
            <p className="mt-4 text-xl text-[#1a1a1a]/80">We build it. We run it. You own it.</p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { Icon: Target, title: 'BUILD', desc: 'Turn ideas into real, branded machines', img: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg' },
              { Icon: Rocket, title: 'LAUNCH', desc: 'Fast kits, converting sites, viral marketing', img: '/pace-fl-concepts-on-concepts-business-launch-kit-01.jpg' },
              { Icon: TrendingUp, title: 'RUN', desc: 'Daily assistant, cleaning, content, and ops that do not quit', img: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg' },
            ].map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -6 }} className="card-white group overflow-hidden shadow-md transition-all hover:shadow-xl">
                <div className="mb-5 overflow-hidden rounded-xl">
                  <Image src={c.img} alt={`${c.title} service by Concepts On Concepts`} width={600} height={400} className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f22f46] text-white">
                  <c.Icon className="h-7 w-7" />
                </div>
                <h3 className="headline-font mb-3 text-2xl font-black text-[#f22f46]">{c.title}</h3>
                <p className="text-[#1a1a1a]/80">{c.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/services" className="btn-lift ripple inline-block rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Explore All Services</Link>
            <Link href="/process" className="btn-lift inline-block rounded-full border-2 border-[#f22f46] px-8 py-4 font-bold text-[#f22f46] transition-all hover:bg-[#f22f46] hover:text-white">See the Process</Link>
          </div>
        </div>
      </section>

      {/* ── Founder + About teaser ── */}
      <section className="bg-[#f22f46] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl shadow-xl">
              <Image src="/portrait.jpg" alt="Concepts On Concepts founder in Pace Florida" width={800} height={900} className="h-[400px] w-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Not Another Agency.</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/85">
                Based in Pace, FL. I build businesses AND execute the daily grind — VA power, cleaning, content, the whole stack. One partner. No ghosting. Real momentum.
              </p>
              <Link href="/about" className="btn-lift mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#f22f46]">
                Learn More About Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden bg-[#1a1a1a] py-24">
        <div className="absolute inset-0 bg-linear-to-br from-[#f22f46]/20 via-transparent to-[#d4af37]/10" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="headline-font mb-6 text-4xl font-black text-white md:text-6xl">
            Ready to Stop Side-Hustling<br />and Start Owning?
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mx-auto mb-14 max-w-2xl text-lg text-white/70">
            Pick your path. Both lead to real momentum.
          </motion.p>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.04 }} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
              <h3 className="headline-font mb-3 text-2xl font-bold text-white">Full Build Mode</h3>
              <p className="mb-6 text-white/60">Complete business creation from idea to launch</p>
              <Link href="/signup" className="btn-lift ripple block rounded-full bg-[#f22f46] py-3 text-center font-bold text-white">Book Free Discovery Call</Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.04 }} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
              <h3 className="headline-font mb-3 text-2xl font-bold text-white">Instant Mode</h3>
              <p className="mb-6 text-white/60">Get help today with flat-rate execution</p>
              <Link href="/services/assistant-services" className="btn-lift gold-glow block rounded-full bg-[#d4af37] py-3 text-center font-bold text-[#1a1a1a]">Hire Me For The Day</Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
