import Image from 'next/image';
import Link from 'next/link';

const primaryLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
];

const secondaryLinks = [
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/local', label: 'Local' },
  { href: '/faq', label: 'FAQ' },
];

export function GlobalHeader() {
  return (
    <header className="site-header">
      <div className="navbar mx-auto max-w-7xl px-4 md:px-6">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost btn-circle text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 w-64 rounded-box bg-base-100 p-2 text-base-content shadow">
              {[...primaryLinks, ...secondaryLinks].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/" className="ml-1 flex items-center gap-2 md:ml-0">
            <Image src="/favicon.ico" alt="Concepts On Concepts" width={28} height={28} className="rounded" />
            <span className="headline-font text-lg font-extrabold tracking-wide text-white md:text-xl">CONCEPTS</span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/90 hover:bg-white/10 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-2">
          <div className="hidden md:flex items-center gap-1">
            {secondaryLinks.map((link) => (
              <Link key={link.href} href={link.href} className="btn btn-ghost btn-sm text-white/90 hover:bg-white/10 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/signup" className="btn btn-sm border-none bg-white font-bold text-[#f22f46] hover:bg-white/90">
            Book Call
          </Link>
        </div>
      </div>
    </header>
  );
}
