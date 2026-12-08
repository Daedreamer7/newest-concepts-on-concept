import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { BusinessPackages, MonthlySupport } from '@/components/business-packages';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/pricing" },
  title: 'Pricing',
  description: 'Compare Business Reset, Business Builder, Business Accelerator, and Business OS. Explore setup pricing, monthly support, and custom AI Lab services.',
};

const options = [
  { number: '01', name: 'Focused Workday', price: 'Scoped', cadence: 'per day', summary: 'A single day of agreed, focused execution.', items: ['Up to 8 working hours', 'Priorities confirmed before the day', 'Progress check-in and handoff', 'Admin, research, content batching, setup, or outreach prep'], href: '/book?service=assistant-services', cta: 'Request a workday', featured: true },
  { number: '02', name: 'Business Build', price: 'From $9,997', cadence: 'project', summary: 'A scoped path from idea or scattered pieces to a working launch.', items: ['Brand and offer foundations', 'Website and lead pathway', 'Practical systems and documentation', 'Written scope, milestones, and payment schedule'], href: '/book?service=business-builds', cta: 'Scope a build', featured: false },
  { number: '03', name: 'Ongoing Support', price: 'From $1,997', cadence: 'per month', summary: 'Keep improving and executing after the initial build.', items: ['Monthly priorities and capacity agreed in writing', 'Hands-on updates and implementation', 'Marketing and operations support', 'Clear monthly review and next-step plan'], href: '/book?service=growth', cta: 'Discuss support', featured: false },
];

export default function PricingPage() {
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      <section className="relative isolate overflow-hidden bg-[#191817] px-6 pb-16 pt-32 text-white md:pb-24" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center top', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-7xl -translate-y-10 md:-translate-y-16">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Pricing that starts with scope</p>
          <h1 className="mt-5 max-w-5xl text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">Know the investment.<br /><span className="text-[#f22f46]">Know what it covers.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Four packages for the next stage of your business. Compare what’s included, then confirm your scope, timeline, and investment with us.</p>
        </div>
      </section>
      <BusinessPackages detailed />
      <MonthlySupport />
      <section className="bg-[#191817] px-6 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#e3bd54]">Concepts AI Lab</p><h2 className="mt-3 text-3xl font-black">Data. Intelligence. Development.</h2><p className="mt-4 max-w-2xl leading-relaxed text-white/75">Dataset development, model training, fine-tuning, custom AI knowledge systems, and deployment. AI development is scoped and quoted separately.</p></div>
          <Link href="/services/ai-lab" className="inline-flex shrink-0 items-center gap-2 font-bold text-white underline underline-offset-4">Explore AI Lab services <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <section aria-labelledby="custom-work-heading" className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <h2 id="custom-work-heading" className="text-3xl font-black">Focused work and custom engagements</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-black/70">For a day of execution, a complete brand-to-launch build, or an ongoing engagement with broader delivery capacity, we also offer:</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
        {options.map((option) => <article key={option.number} className={`flex flex-col rounded-3xl p-7 md:p-8 ${option.featured ? 'bg-[#f22f46] text-white' : 'bg-white ring-1 ring-black/5'}`}>
          <span className={`text-xs font-bold tracking-[.2em] ${option.featured ? 'text-white/65' : 'text-[#f22f46]'}`}>{option.number} / OFFER</span>
          <h2 className="mt-7 text-2xl font-black">{option.name}</h2>
          <p className={`mt-3 min-h-12 leading-relaxed ${option.featured ? 'text-white/75' : 'text-[#1a1a1a]/65'}`}>{option.summary}</p>
          <p className="mt-7 text-4xl font-black">{option.price}<span className={`ml-2 text-sm font-semibold ${option.featured ? 'text-white/70' : 'text-[#1a1a1a]/55'}`}>{option.cadence}</span></p>
          <ul className="mt-7 space-y-3">{option.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${option.featured ? 'text-white' : 'text-[#f22f46]'}`} /><span className={option.featured ? 'text-white/85' : 'text-[#1a1a1a]/75'}>{item}</span></li>)}</ul>
          <Link href={option.href} className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold ${option.featured ? 'mt-9 bg-white text-[#f22f46]' : 'mt-9 bg-[#191817] text-white'}`}>{option.cta}<ArrowRight className="h-4 w-4" /></Link>
        </article>)}
        </div>
      </section>
      <section className="bg-[#f3f4f6] px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1fr] md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">No surprise scope</p><h2 className="mt-3 text-3xl font-black md:text-4xl">Before a project starts, you’ll have it in writing.</h2></div>
          <ul className="space-y-3 text-[#1a1a1a]/75">{['What we will deliver', 'What is outside the scope', 'Timeline and your review points', 'Price, deposit, and remaining payment dates'].map((line) => <li key={line} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-[#f22f46]" />{line}</li>)}</ul>
          <div className="md:col-span-2"><Link href="/services" className="inline-flex items-center gap-2 font-bold text-[#f22f46]">Browse all services <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>
    </div>
  );
}
