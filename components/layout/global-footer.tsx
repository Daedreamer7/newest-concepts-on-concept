import Link from 'next/link';
import { siteConfig } from '@/lib/site';

const navColumns = [
  {
    heading: 'Services',
    links: [
      { href: '/services', label: 'All Services' },
      { href: '/services/business-builds', label: 'Business Builds' },
      { href: '/services/assistant-services', label: 'Assistant Services' },
      { href: '/services/launch-kits', label: 'Launch Kits' },
      { href: '/services/websites', label: 'Websites' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/process', label: 'Process' },
      { href: '/results', label: 'Results' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/local', label: 'Local' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
];

const socialLinks = [
  { href: 'https://instagram.com/conceptsonconcepts', label: 'Instagram' },
  { href: 'https://www.tiktok.com/@conceptsonconcepts', label: 'TikTok' },
  { href: 'https://www.facebook.com/conceptsonconcepts', label: 'Facebook' },
];

export function GlobalFooter() {
  return (
    <footer className="site-footer mt-16">
      <div className="mx-auto max-w-7xl px-6 py-14">
        {/* Top: brand + columns */}
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <p className="headline-font text-xl font-extrabold tracking-wide text-white">
              {siteConfig.name}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
              Business builds, launch kits, VA execution, and growth systems. Based in {siteConfig.location}. No ghosting guaranteed.
            </p>
            <Link
              href="/signup"
              className="mt-5 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#f22f46] transition-transform hover:-translate-y-0.5"
            >
              Book Free Discovery Call
            </Link>
          </div>

          {/* Nav columns */}
          {navColumns.map((col) => (
            <div key={col.heading}>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/50">
                {col.heading}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/15" />

        {/* Bottom: legal + social + copyright */}
        <div className="flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/55">
            <a href={`mailto:${siteConfig.supportEmail}`} className="transition-colors hover:text-white">
              {siteConfig.supportEmail}
            </a>
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms</Link>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/55 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-white/40">
            © {siteConfig.year} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
