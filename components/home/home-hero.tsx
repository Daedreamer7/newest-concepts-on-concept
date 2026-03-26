'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, Users, Zap } from 'lucide-react';

const heroThumbs = [
  '/pace-fl-concepts-on-concepts-brand-build-01.jpeg',
  '/pace-fl-concepts-on-concepts-website-dashboard-01.jpg',
  '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg',
];

export function HomeHero() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.08]);

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
        <Image
          src="/pace-fl-concepts-on-concepts-team-in-action-01.jpg"
          alt="Concepts On Concepts team in action in Pace Florida"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#f22f46]/90 via-[#f22f46]/70 to-[#1a1a1a]/60" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-white/80">
          Pace, FL • Business Build Studio
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="headline-font kinetic-text mb-6 max-w-4xl text-[3.5rem] font-black leading-[0.88] text-white sm:text-[5rem] md:text-[6.5rem] xl:text-[8rem]">
          Build the Damn
          <br />
          Business.
        </motion.h1>

        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="headline-font mb-8 text-2xl font-bold text-[#d4af37] md:text-4xl">
          We Handle the Rest.
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mb-12 max-w-2xl text-lg text-white/90 md:text-xl">
          <span className="font-bold text-white">Idea → Brand → Website → Systems → Marketing → Execution → Paid.</span>
          <br />
          No ghosting. No guesswork. Just momentum that actually moves.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-col items-start gap-5 sm:flex-row">
          <Link href="/signup" className="btn btn-lg border-none bg-white font-black text-[#f22f46] hover:bg-white/90">
            Book Free Discovery Call <ArrowRight className="ml-1 h-5 w-5" />
          </Link>
          <Link href="/services/assistant-services" className="btn btn-lg btn-outline border-white text-white hover:border-white hover:bg-white hover:text-[#f22f46]">
            Hire Me For The Day
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex flex-wrap items-center gap-3 text-sm">
          <span className="badge badge-outline border-white/50 bg-white/10 px-3 py-3 text-white"><MapPin className="mr-1 h-4 w-4" /> Pace, FL</span>
          <span className="badge badge-outline border-white/50 bg-white/10 px-3 py-3 text-white"><Users className="mr-1 h-4 w-4" /> Real Humans</span>
          <span className="badge badge-outline border-white/50 bg-white/10 px-3 py-3 text-white"><Zap className="mr-1 h-4 w-4" /> 2026 Energy</span>
        </motion.div>

        <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
          {heroThumbs.map((src, i) => (
            <motion.div key={src} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + i * 0.15 }} className="card overflow-hidden border border-white/30 bg-white/10 shadow-xl backdrop-blur">
              <figure>
                <Image src={src} alt="Concepts On Concepts project in Pace FL" width={320} height={220} className="h-24 w-full object-cover md:h-32" />
              </figure>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
