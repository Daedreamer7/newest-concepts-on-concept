'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { X, Menu, ChevronRight, ArrowRight } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/process', label: 'Process' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const mobileExtraLinks = [
  { href: '/results', label: 'Results' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/local', label: 'Local (Florida)' },
  { href: '/faq', label: 'FAQ' },
  { href: '/careers', label: 'Careers' },
];

export function GlobalHeader() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerBlur = useTransform(scrollY, [0, 50], [0, 8]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <>
      <motion.header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'shadow-sm' : ''}`}
        style={{
          backgroundColor: isScrolled ? 'hsl(0 0% 100% / 0.94)' : 'rgba(15, 14, 13, 0.25)',
          backdropFilter: `blur(${headerBlur}px)` as unknown as string,
        }}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(!open)}
              className={`md:hidden flex h-10 w-10 items-center justify-center rounded-lg transition hover:bg-foreground/10 ${isScrolled ? 'text-foreground' : 'text-white'}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link href="/" className="flex items-center space-x-3" onClick={() => setOpen(false)}>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
                <Image src="/logo.PNG" alt="Concepts On Concepts" width={40} height={40} className="h-10 w-auto object-contain" />
              </motion.div>
              <motion.span className={`whitespace-nowrap text-sm font-bold tracking-tight sm:text-lg ${isScrolled ? 'text-foreground' : 'text-white'}`} whileHover={{ scale: 1.02 }}>
                Concepts on Concepts
              </motion.span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <motion.div key={link.href} whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
                <Link
                  href={link.href}
                  className={`${isScrolled ? 'text-foreground' : 'text-white'} hover:text-brand transition-colors font-medium`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className={`rounded-full border px-4 py-2 text-sm font-bold transition hover:bg-white/10 ${isScrolled ? 'border-foreground/25 text-foreground' : 'border-white/45 text-white'}`}
            >
              Log in
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:opacity-90"
            >
              Start a Concept
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </motion.header>

      <Dialog open={open} onClose={setOpen} className="relative z-[60] md:hidden">
        <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
        <DialogPanel id="mobile-navigation" className="fixed right-0 top-0 flex h-full w-[min(300px,100vw)] flex-col bg-background border-l border-border">
          <div className="flex h-16 items-center justify-between border-b border-border px-5">
            <DialogTitle className="text-sm font-bold text-foreground">Menu</DialogTitle>
            <button onClick={() => setOpen(false)} className="text-foreground/60 hover:text-foreground" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">
            <div className="mb-3 px-2 text-[10px] font-bold uppercase tracking-widest text-foreground/40">Navigate</div>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-foreground/80 transition hover:bg-foreground/5 hover:text-brand"
              >
                {link.label}
                <ChevronRight className="h-4 w-4 text-foreground/30" />
              </Link>
            ))}

            <div className="mb-3 mt-6 px-2 text-[10px] font-bold uppercase tracking-widest text-foreground/40">More</div>
            {mobileExtraLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-foreground/60 transition hover:bg-foreground/5 hover:text-brand"
              >
                {link.label}
                <ChevronRight className="h-3.5 w-3.5 text-foreground/20" />
              </Link>
            ))}
          </div>

          <div className="border-t border-border p-4 space-y-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-xl border border-border px-4 py-3 text-sm font-bold text-foreground transition hover:bg-foreground/5"
            >
              Log in
            </Link>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              Start a Concept
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </DialogPanel>
      </Dialog>
    </>
  );
}
