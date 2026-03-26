import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Results | Concepts On Concepts — Real Wins, Real Numbers',
  description: 'Case studies, metrics, and project photos from real clients in Pace, FL. See the results Concepts On Concepts delivers.',
};

export default function ResultsPage() {
  return (
    <div className="bg-[#f7f3e3]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f22f46] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-white/70">Proof</p>
          <h1 className="headline-font max-w-4xl text-4xl font-black text-white sm:text-6xl">
            Real People. Real Wins.<br />2026 Energy.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Case studies, metrics, and project photos from real clients in Pace, FL and beyond.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-14 text-center text-3xl font-black text-[#f22f46] md:text-5xl">The Numbers That Matter</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { metric: '$8k/mo', result: 'Cleaning biz hit $8k/mo', time: 'in 6 weeks', type: 'Case Study' },
              { metric: '+250%', result: 'Website conversion +250%', time: 'first month', type: 'Testimonial' },
              { metric: '20 hrs', result: 'VA saved 20 hrs/week', time: 'immediately', type: 'Portfolio' },
            ].map((item) => (
              <div key={item.metric} className="rounded-3xl border-2 border-[#f22f46]/15 bg-white p-8 shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#f22f46]">{item.type}</span>
                  <CheckCircle className="h-5 w-5 text-[#f22f46]" />
                </div>
                <p className="text-5xl font-black text-[#f22f46]">{item.metric}</p>
                <h3 className="headline-font mt-3 text-xl font-bold text-[#1a1a1a]">{item.result}</h3>
                <p className="mt-1 text-[#1a1a1a]/60">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Growth Chart */}
      <section className="bg-[#f7f3e3] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="overflow-hidden rounded-3xl border border-[#f22f46]/10 bg-white shadow-md">
            <Image src="/pace-fl-concepts-on-concepts-results-growth.svg" alt="Concepts On Concepts client results growth" width={800} height={600} className="h-72 w-full object-cover md:h-96" />
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Project Gallery</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { src: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg', caption: 'Brand build sprint in Pace, FL' },
              { src: '/pace-fl-concepts-on-concepts-website-dashboard-01.jpg', caption: 'Website and dashboard deliverable' },
              { src: '/pace-fl-concepts-on-concepts-commercial-cleaning-01.jpg', caption: 'Commercial cleaning in Pace, FL' },
              { src: '/pace-fl-concepts-on-concepts-content-production-01.jpeg', caption: 'Content production workflow' },
              { src: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg', caption: 'VA workflow optimization' },
              { src: '/pace-fl-concepts-on-concepts-office-cleaning-before-after-01.jpeg', caption: 'Office cleaning before/after' },
              { src: '/pace-fl-concepts-on-concepts-business-launch-kit-01.jpg', caption: 'Launch kit assets' },
              { src: '/pace-fl-concepts-on-concepts-marketing-system-01.jpg', caption: 'Marketing systems build' },
              { src: '/pace-fl-concepts-on-concepts-local-service-growth-01.jpg', caption: 'Local growth milestone' },
            ].map((image) => (
              <figure key={image.src} className="group overflow-hidden rounded-2xl border border-[#f22f46]/10 bg-white shadow-sm transition-all hover:shadow-lg">
                <Image src={image.src} alt={image.caption} width={720} height={540} className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <figcaption className="px-4 py-3 text-sm font-semibold text-[#1a1a1a]/70">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">Want Results Like These?</h2>
          <p className="mt-4 text-lg text-white/60">Let&apos;s build yours. Free discovery call — zero pressure.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Hire Me For The Day</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
