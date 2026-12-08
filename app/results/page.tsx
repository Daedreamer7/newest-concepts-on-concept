import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/results" },
  title: 'Results — Real Wins, Real Numbers',
  description: 'Case studies, metrics, and project photos from real clients in Florida. See the results Concepts On Concepts delivers.',
};

export default function ResultsPage() {
  return (
    <div className="bg-[#ffffff]">

      <PageHero
        label="Proof"
        title="Real People. Real Wins. 2026 Energy."
        subtitle="Case studies, metrics, and project photos from real clients in Florida and beyond."
        image="/red-desk.jpg"
      />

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
      <section className="bg-[#ffffff] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="overflow-hidden rounded-3xl border border-[#f22f46]/10 bg-white shadow-md">
            <Image src="/pace-fl-concepts-on-concepts-results-growth.svg" alt="Concepts On Concepts client results growth" width={800} height={600} className="h-72 w-full object-cover md:h-96" style={{ width: 'auto', height: 'auto' }} />
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="headline-font mb-12 text-center text-3xl font-black text-[#f22f46] md:text-5xl">Project Gallery</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { src: '/websie-1.png', caption: 'ModernSpace — custom cabinet website' },
              { src: '/guru-ex.png', caption: 'Guru — product launch landing page' },
              { src: '/hotel-ex.png', caption: 'TripyTrip — hospitality booking dashboard' },
              { src: '/dashboard-ex.png', caption: 'Concepts client portal — proposals & deliverables' },
              { src: '/delivery-ex.png', caption: 'Restaurant ordering & delivery interface' },
              { src: '/shopping-cart-example.png', caption: 'Shopping cart & checkout experience' },
              { src: '/proj-proposals.png', caption: 'Project proposals & client handoff' },
              { src: '/marketing-mgmt-ex.png', caption: 'Marketing management dashboard' },
              { src: '/marketing-mgmt(google.png', caption: 'Google Ads campaign management' },
              { src: '/marketing-mgmt-(insta).png', caption: 'Instagram marketing management' },
              { src: '/video-production-studio-with-green-screen.jpg', caption: 'Video production studio' },
              { src: '/professional-office-cleaning-service-in-action.png', caption: 'Commercial office cleaning' },
              { src: '/large-format-banner-printing.jpg', caption: 'Large-format printing' },
              { src: '/Concepts+ Marketing agency.jpg', caption: 'Marketing agency brand work' },
            ].map((image) => (
              <figure key={image.src} className="group overflow-hidden rounded-2xl border border-[#f22f46]/10 bg-[#191817] shadow-sm transition-all hover:shadow-lg">
                <div className="relative aspect-[2/1]">
                  <Image src={image.src} alt={image.caption} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
                </div>
                <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-[#1a1a1a]/70">{image.caption}</figcaption>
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
            <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book a Consultation</Link>
            <Link href="/services/assistant-services" className="btn-lift rounded-full bg-[#d4af37] px-8 py-4 font-bold text-[#1a1a1a]">Build with Us</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
