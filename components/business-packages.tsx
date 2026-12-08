import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { businessPackages, monthlySupport } from '@/lib/packages';

const defaultCopy = {
  eyebrow: 'Concepts On Concepts · Business Solutions',
  title: 'Business solutions that move businesses forward.',
  intro: 'Establish. Organize. Grow. Scale. Start with the package that fits your business today and build on it as your needs change.',
};

export function BusinessPackages({ detailed = false, copy = defaultCopy }: { detailed?: boolean; copy?: { eyebrow: string; title: string; intro: string } }) {
  return (
    <section id="business-packages" aria-labelledby="packages-heading" className="scroll-mt-24 bg-[#f3f4f6] px-6 py-16 text-[#1a1a1a] md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-[#f22f46]">{copy.eyebrow}</p>
        <h2 id="packages-heading" className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight md:text-5xl">{copy.title}</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-black/70">{copy.intro}</p>
        <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {businessPackages.map((pkg) => (
            <article id={pkg.slug} key={pkg.slug} className={`flex scroll-mt-24 flex-col rounded-3xl border p-6 ${pkg.slug === 'business-os' ? 'border-[#191817] bg-[#191817] text-white' : 'border-black/10 bg-white'}`}>
              <p className={`text-xs font-bold uppercase tracking-[.16em] ${pkg.slug === 'business-os' ? 'text-[#e3bd54]' : 'text-[#f22f46]'}`}>{pkg.number} / {pkg.stage}{pkg.number === '01' ? ' · Start here' : pkg.number === '04' ? ' · Premium' : ''}</p>
              <h3 className="mt-5 text-2xl font-black">{pkg.name}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{pkg.tagline}</p>
              <p className="mt-6 text-4xl font-black">{pkg.price}</p>
              <p className="mt-2 text-xs leading-relaxed opacity-75">{pkg.priceNote}</p>
              <p className="mt-6 text-sm leading-relaxed opacity-80"><strong>For:</strong> {pkg.audience}</p>
              {detailed && <>
                <p className="mt-6 text-sm font-bold">{pkg.includes ? `Everything in ${pkg.includes}, plus:` : 'What’s included'}</p>
                <ul className="mt-4 space-y-3">
                  {pkg.features.map((feature) => <li key={feature} className="flex gap-2 text-sm leading-relaxed"><Check aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${pkg.slug === 'business-os' ? 'text-[#e3bd54]' : 'text-[#f22f46]'}`} /><span className="opacity-85">{feature}</span></li>)}
                </ul>
                <p className="mb-6 mt-6 border-t border-current/15 pt-5 text-sm leading-relaxed opacity-80"><strong>The outcome:</strong> {pkg.outcome}</p>
              </>}
              <Link href={detailed ? `/book?service=${pkg.slug}` : `/pricing#${pkg.slug}`} className="mt-auto pt-7 text-sm font-bold">
                <span className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 ${pkg.slug === 'business-os' ? 'bg-white text-[#191817]' : 'bg-[#f22f46] text-white'}`}>{detailed ? `Build with Us: ${pkg.name}` : 'See what’s included'}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-black/65">Reset, Builder, and Accelerator show illustrative one-time setup prices. Business OS starts at $3,997 with a custom scope. We confirm deliverables and pricing before work begins. Software subscriptions and third-party costs are separate and disclosed in your scope.</p>
      </div>
    </section>
  );
}

export function MonthlySupport() {
  return (
    <section id="monthly-support" aria-labelledby="support-heading" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-[#f22f46]">After the setup</p>
        <h2 id="support-heading" className="mt-4 text-3xl font-black md:text-4xl">Keep your systems working.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-black/70">Optional monthly services, priced separately from your initial setup. Support scope and capacity are agreed before you start.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {monthlySupport.map((support) => <li key={support.slug} className="flex flex-col rounded-2xl border border-black/10 p-5">
            <h3 className="font-bold">{support.name}</h3>
            <p className="mt-4 text-3xl font-black">{support.price}<span className="text-sm font-normal text-black/65"> / month</span></p>
            <Link href={`/book?service=${support.slug}`} className="mt-auto pt-5 text-sm font-bold text-[#f22f46]">Build with Us: {support.name.toLowerCase()} <ArrowRight aria-hidden="true" className="inline h-4 w-4" /></Link>
          </li>)}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-black/65">Proposed monthly prices. Software subscriptions and third-party costs are quoted separately.</p>
      </div>
    </section>
  );
}
