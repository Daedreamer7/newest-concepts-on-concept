import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { MapPin, Phone, Mail, ArrowRight, Clock } from 'lucide-react';
import { services } from '@/lib/services';

const footerColumns = [
  {
    heading: 'Services',
    links: services.map((service) => ({ href: `/services/${service.slug}`, label: service.current })),
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/process', label: 'Our Process' },
      { href: '/results', label: 'Results' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/perks', label: 'Perks' },
      { href: '/testimonials', label: 'Testimonials' },
      { href: '/blog', label: 'Blog' },
      { href: '/careers', label: 'Careers' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { href: '/contact', label: 'Contact Us' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/book', label: 'Book a Consultation' },
      { href: '/faq', label: 'FAQ' },
      { href: '/local', label: 'Local (Florida)' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
    ],
  },
];

const socialLinks = [
  {
    href: 'https://instagram.com/conceptsonconcepts',
    label: 'Instagram',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    href: 'https://www.tiktok.com/@conceptsonconcepts',
    label: 'TikTok',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.1a8.16 8.16 0 005.58 2.2V11.3a4.85 4.85 0 01-3.77-1.85V6.69h3.77z" />
      </svg>
    ),
  },
  {
    href: 'https://www.facebook.com/conceptsonconcepts',
    label: 'Facebook',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: 'https://linkedin.com/company/conceptsonconcepts',
    label: 'LinkedIn',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export function GlobalFooter() {
  return (
    <footer className="site-footer">
      {/* Pre-footer CTA */}
      <div className="border-b border-white/10 bg-[#f22f46]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
          <div>
            <h3 className="headline-font text-2xl font-black text-white md:text-3xl">
              Ready to build something real?
            </h3>
            <p className="mt-1 text-white/80">
              Bring us the messy version. We’ll help find the next move.
            </p>
          </div>
          <Link
            href="/book"
            className="flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#f22f46] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start a Concept
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo.PNG" alt="Concepts On Concepts" width={36} height={36} className="object-contain" />
              <div className="flex flex-col leading-none">
                <span className="headline-font text-lg font-extrabold tracking-wide text-white">CONCEPTS</span>
                <span className="text-[9px] font-medium tracking-[0.2em] text-white/40">ON CONCEPTS</span>
              </div>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Branding, websites, systems, marketing, and hands-on support for businesses ready to make the next move.
            </p>

            <div className="mt-6 space-y-3">
              <a href={`tel:+1-${siteConfig.phone}`} className="flex items-center gap-2.5 text-sm text-white/60 transition hover:text-white">
                <Phone className="h-4 w-4 text-[#f22f46]" /> Call now
              </a>
              <a href="mailto:hello@conceptsonconcepts.net" className="flex items-center gap-2.5 text-sm text-white/60 transition hover:text-white">
                <Mail className="h-4 w-4 text-[#f22f46]" /> hello@conceptsonconcepts.net
              </a>
              <div className="flex items-center gap-2.5 text-sm text-white/60">
                <MapPin className="h-4 w-4 text-[#f22f46]" /> Based in Florida
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/60">
                <Clock className="h-4 w-4 text-[#f22f46]" /> Mon–Fri 9am–5pm CST
              </div>
            </div>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition hover:bg-[#f22f46] hover:text-white"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white/40">
                {col.heading}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/40 md:flex-row">
          <p>© {siteConfig.year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms of Service</Link>
            <Link href="/sitemap.xml" className="transition hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
