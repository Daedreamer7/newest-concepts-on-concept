import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { TrustStrip } from './service-shell';

const examples = [
  { name: 'Gentry Concepts', category: 'Business & service website', image: '/gentryconcepts.png', alt: 'Gentry Concepts cabinet business website with kitchen photography, product and service navigation, and a request a quote button', description: 'A bold business presence that brings products, services, and quote requests together, with a clear path for customers planning their next project.', tags: ['Service navigation', 'Quote requests'] },
  { name: 'ModernSpace', category: 'Brand & product website', image: '/websie-1.png', alt: 'ModernSpace cabinet website with a full-width kitchen photograph and collection call to action', description: 'A spacious, image-led storefront that puts the product first and gives visitors a clear next step.', tags: ['Product collections', 'Service inquiries'] },
  { name: 'Guru', category: 'Product launch landing page', image: '/guru-ex.png', alt: 'Guru landing page with bold white typography and a blue waitlist button on a black background', description: 'One focused message. One clear action. A bold landing page designed around introducing an idea and capturing interest.', tags: ['Launch messaging', 'Waitlist signup'] },
  { name: 'TripyTrip', category: 'Hospitality dashboard example', image: '/hotel-ex.png', alt: 'TripyTrip hotel dashboard showing arrivals, bookings, revenue charts, and room availability', description: 'A practical view of bookings, rooms, and guest activity that brings everyday operations into one interface.', tags: ['Booking overview', 'Reporting'] },
  { name: 'Concepts client portal', category: 'Client experience & handoff', image: '/dashboard-ex.png', alt: 'Concepts client portal with presentation materials, project proposals, brand guidelines, and deliverables', description: 'A dedicated home for proposals, brand assets, presentations, and project deliverables. A clearer experience after the first inquiry.', tags: ['Client resources', 'Project handoff'] },
  { name: 'Shopping & checkout', category: 'E-commerce interface example', image: '/shopping-cart-example.png', alt: 'Concepts on Concepts shopping cart panel with service packages, quantity controls, an order total, and a checkout button', description: 'A shopping cart experience that keeps package selections, quantities, and totals in view as customers move toward checkout.', tags: ['Service packages', 'Shopping cart'] },
  { name: 'Restaurant ordering & delivery', category: 'Ordering interface example', image: '/delivery-ex.png', alt: 'Restaurant ordering interface with menu categories, a delivery order panel, payment options, and order status cards', description: 'An ordering workspace that brings menu browsing, delivery selections, and order status together in one practical interface.', tags: ['Online ordering', 'Delivery workflow'] },
];

export function WebsiteShowcase() {
  return (
    <>
      <section className="overflow-hidden bg-[#191817] text-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 md:pb-24 md:pt-32">
          <nav aria-label="Breadcrumb" className="mb-12 text-sm text-white/60"><Link href="/services" className="hover:text-white">All Services</Link><span className="mx-3">/</span>Websites & Digital Presence</nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Your next chapter, online.</p>
              <h1 className="mt-6 text-5xl font-black uppercase leading-[.96] tracking-[-.04em] sm:text-6xl lg:text-7xl">A website that <span className="text-[#f22f46]">works as hard</span> as you do.</h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">Turn what you do into a digital experience people understand, trust, and act on. Custom websites, landing pages, and connected tools built around your business.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-[#f22f46] px-6 py-4 font-bold text-white">Start a Concept <ArrowRight className="h-4 w-4" /></Link>
                <a href="#website-examples" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-4 font-bold">Explore the examples <ArrowDown className="h-4 w-4" /></a>
              </div>
            </div>
            <div className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-white/20 bg-[#2b2927] shadow-2xl">
                <div aria-hidden="true" className="flex items-center gap-1.5 px-4 py-3"><span className="h-2 w-2 rounded-full bg-[#f22f46]" /><span className="h-2 w-2 rounded-full bg-[#e3bd54]" /><span className="h-2 w-2 rounded-full bg-white/30" /><span className="ml-4 text-[10px] uppercase tracking-[.2em] text-white/50">ModernSpace / Website example</span></div>
                <Image src="/websie-1.png" alt="ModernSpace website example featuring modern cabinetry and a collection browsing call to action" width={3310} height={1512} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
              </div>
              <div className="ml-auto mt-5 w-4/5 overflow-hidden rounded-xl border border-white/20 shadow-2xl">
                <Image src="/guru-ex.png" alt="Guru product launch page with a bold headline and waitlist signup" width={3188} height={1564} sizes="(min-width: 1024px) 40vw, 80vw" className="h-auto w-full" />
              </div>
              <p className="mt-4 text-right text-xs text-white/50">Different businesses. A distinct direction for each.</p>
            </div>
          </div>
          <TrustStrip />
        </div>
      </section>

      <section id="website-examples" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:py-24">
        <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">Selected website & interface examples</p><h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">See what’s possible.</h2></div>
          <p className="max-w-lg text-base leading-relaxed text-black/60">From a first impression to the tools behind the scenes, explore different ways your business can show up online. Open any image for a closer look.</p>
        </div>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {examples.map((example, i) => (
            <article key={example.name} className="min-w-0">
              <a href={example.image} target="_blank" rel="noopener noreferrer" aria-label={`View ${example.name} example image in a new tab`} className="group block overflow-hidden rounded-2xl border border-black/10 bg-[#f3f2ef] p-3 outline-offset-4 sm:p-5">
                <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-[#191817]">
                  <Image src={example.image} alt={example.alt} fill sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
                </div>
                <span className="mt-3 flex items-center justify-between text-xs font-semibold text-black/60">{String(i + 1).padStart(2, '0')} / {example.category}<ArrowUpRight className="h-4 w-4" /></span>
              </a>
              <h3 className="mt-5 text-2xl font-black">{example.name}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-black/60">{example.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{example.tags.map(tag => <span key={tag} className="rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-black/60">{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f3f2ef] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">Built around the next step</p><h2 className="mt-4 max-w-lg text-4xl font-black tracking-tight">Make it easy to go from “just looking” to “let’s do this.”</h2><p className="mt-5 max-w-lg leading-relaxed text-black/60">Your site needs a clear job. We map the pages, content, and connections around what your customers need to do.</p><Link href="/book" className="mt-7 inline-flex items-center gap-2 font-bold text-[#c91f35]">Book a Consultation <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="space-y-6">{[
            ['Get the inquiry', 'Service pages, project galleries, and contact forms that help visitors understand your offer and reach out.'],
            ['Book the next step', 'Scheduling and booking connections that make it easier to move from interest to a conversation.'],
            ['Support the business', 'Scope in a storefront, client portal, or dashboard when your business needs more than a brochure.'],
          ].map(([title, body]) => <div key={title} className="flex gap-4 border-b border-black/10 pb-6"><Check className="mt-1 h-5 w-5 shrink-0 text-[#f22f46]" /><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-black/60">{body}</p></div></div>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pt-20">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f22f46]">The foundation</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">Good design. A clear purpose. Room to grow.</h2>
      </section>
    </>
  );
}

export function WebsiteProcess() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20">
      <div className="rounded-3xl bg-[#191817] p-7 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#e3bd54]">From concept to launch</p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">A clear path to your new website.</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{[
          ['Define', 'We talk through your audience, offers, existing site, and goals. Pages, integrations, and scope are agreed before the build.'],
          ['Design', 'We shape the structure, visual direction, and content around your brand, with space for your feedback.'],
          ['Build & review', 'We build the pages and agreed connections, then check layouts, links, and customer journeys across screen sizes.'],
          ['Launch & hand off', 'We prepare the site for launch and walk you through the files, access, and next steps. Ongoing support can be scoped separately.'],
        ].map(([title, description], i) => <li key={title}><span className="text-sm font-bold text-[#e3bd54]">0{i + 1}</span><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-white/65">{description}</p></li>)}</ol>
      </div>
    </section>
  );
}
