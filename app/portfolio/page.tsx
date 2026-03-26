import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Portfolio | Concepts On Concepts — Real Work, No Stock Photos',
  description: 'Browse real projects built by Concepts On Concepts — business builds, brand kits, websites, and cleaning in Pace, FL and beyond.',
};

const projects = [
  {
    title: 'Local Cleaning Empire',
    type: 'Full Business Build',
    metric: '$8k/mo',
    desc: 'From zero to $8k/month cleaning revenue in 6 weeks. Brand, site, booking system, and marketing all built from scratch.',
    img: '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg',
  },
  {
    title: 'Brand Identity Overhaul',
    type: 'Branding & Brand Kit',
    metric: '+250%',
    desc: 'Complete rebrand for a Pace service business. New logo, color system, sales assets, and social templates. Website conversions jumped 250%.',
    img: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg',
  },
  {
    title: 'VA Workflow Automation',
    type: 'Operations & Assistant',
    metric: '20 hrs saved',
    desc: 'Built CRM, automations, and trained a VA workflow that saves 20+ hours per week. Owner now focuses on growth only.',
    img: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg',
  },
  {
    title: 'Service Launch Kit',
    type: 'Launch Kit',
    metric: '$3k in 18 days',
    desc: 'Pressure washing launch kit — pricing, scripts, flyers, booking page. First $3k earned in 18 days.',
    img: '/pace-fl-concepts-on-concepts-business-launch-kit-01.jpg',
  },
  {
    title: 'Converting Website Build',
    type: 'Website & Digital',
    metric: '4.2s → 1.1s',
    desc: 'Mobile-first custom site replacing a slow template. Load time dropped, conversions tripled. SEO foundations baked in.',
    img: '/pace-fl-concepts-on-concepts-website-dashboard-01.jpg',
  },
  {
    title: 'Office Transformation',
    type: 'Cleaning Execution',
    metric: '5-star reviews',
    desc: 'Before/after commercial clean for a Pace office. Led to recurring monthly contract and referral chain.',
    img: '/pace-fl-concepts-on-concepts-office-cleaning-before-after-01.jpeg',
  },
];

const galleryImages = [
  { src: '/pace-fl-concepts-on-concepts-brand-build-02.jpeg', caption: 'Brand kit deliverable' },
  { src: '/pace-fl-concepts-on-concepts-content-production-01.jpeg', caption: 'Content production' },
  { src: '/pace-fl-concepts-on-concepts-website-dashboard-02.jpeg', caption: 'Dashboard build' },
  { src: '/pace-fl-concepts-on-concepts-marketing-system-01.jpg', caption: 'Marketing system' },
  { src: '/pace-fl-concepts-on-concepts-commercial-cleaning-02.jpg', caption: 'Commercial clean' },
  { src: '/pace-fl-concepts-on-concepts-local-service-growth-01.jpg', caption: 'Local growth' },
  { src: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-02.jpeg', caption: 'VA workflow' },
  { src: '/pace-fl-concepts-on-concepts-business-launch-kit-02.jpg', caption: 'Launch kit assets' },
];

export default function PortfolioPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1a1a1a] pt-28 pb-20">
        <div className="absolute inset-0 bg-linear-to-br from-[#f22f46]/25 via-transparent to-[#d4af37]/10" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#d4af37]">Portfolio</p>
          <h1 className="headline-font max-w-4xl text-4xl font-black text-white sm:text-6xl">
            Real Work. Real Results.<br />No Stock Photos.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Every project below is something we actually built, launched, or executed — for real clients in Pace, FL and beyond.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-14 text-3xl font-black text-[#f22f46] md:text-5xl">Case Studies</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="group overflow-hidden rounded-2xl border border-[#f22f46]/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden">
                  <Image src={project.img} alt={project.title} width={720} height={480} className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-[#f22f46]/10 px-3 py-1 text-xs font-bold text-[#f22f46]">{project.type}</span>
                    <div className="flex items-center gap-1.5 text-sm font-black text-[#f22f46]">
                      <CheckCircle className="h-4 w-4" />
                      {project.metric}
                    </div>
                  </div>
                  <h3 className="headline-font text-xl font-bold text-[#1a1a1a]">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/70">{project.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-3xl font-black text-[#f22f46] md:text-5xl">Project Gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image) => (
              <figure key={image.src} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-lg">
                <Image src={image.src} alt={image.caption} width={720} height={540} className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <figcaption className="px-4 py-3 text-sm font-semibold text-[#1a1a1a]/70">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f22f46] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Want Results Like These?</h2>
          <p className="mt-4 text-lg text-white/80">Let&apos;s build yours next.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-white px-8 py-4 font-bold text-[#f22f46]">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full border-2 border-white px-8 py-4 font-bold text-white hover:bg-white hover:text-[#f22f46]">Hire Me For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
