'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

type PageHeroProps = {
  label?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  image?: string;
  /** kept for backward compatibility, not used in new design */
  overlay?: 'red' | 'dark' | 'gold';
  children?: React.ReactNode;
};

export function PageHero({
  label,
  title,
  titleAccent,
  subtitle,
  image = '/concepts-on-concepts-brand-hero-pace-fl.jpg',
  children,
}: PageHeroProps) {
  return (
    <header className="relative flex flex-col items-start justify-center min-h-[70vh] pt-24 lg:pt-28">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt="Concepts On Concepts business building services in Florida"
          fill
          sizes="100vw"
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
      </div>

      <div className="container mx-auto w-full -translate-y-20 px-6 text-left z-10 md:-translate-y-32">
        {label && (
          <motion.p
            className="mb-4 text-sm font-bold uppercase tracking-widest text-white/80"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {label}
          </motion.p>
        )}
        <motion.h1
          className="mb-6 max-w-5xl text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.6)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
          {title}
          {titleAccent && <span className="text-brand">{titleAccent}</span>}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mx-auto mb-10 max-w-2xl text-lg sm:text-xl text-white/95"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1.0] }}
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </header>
  );
}
