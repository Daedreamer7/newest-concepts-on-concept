import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/page-hero';
import { businessPackages } from '@/lib/packages';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/faq" },
  title: 'FAQ — Straight Answers',
  description: 'Everything you need to know about working with Concepts On Concepts — pricing, process, timelines, and local services in Florida.',
};

const faqSections = [
  {
    category: 'Getting Started',
    questions: [
      { q: 'How fast can I get started?', a: 'Most discovery calls are booked within 24-48 hours. After the call, you get a custom blueprint within 48 hours. Build work begins the following week.' },
      { q: 'What if I just have an idea — no business yet?', a: 'That is exactly what Done-For-You Business Builds are for. We take raw ideas and turn them into branded, systemized, launch-ready companies.' },
      { q: 'Do I need to know what I want before calling?', a: 'No. The discovery call is designed to help you figure that out. Come with questions, not answers. We will build the plan together.' },
      { q: 'Is the discovery call really free?', a: 'Yes. Zero cost, zero obligation, zero pressure. You walk away with clarity even if we never work together.' },
    ],
  },
  {
    category: 'Services & Pricing',
    questions: [
      { q: 'Which Business Solutions package should I start with?', a: businessPackages.map((pkg) => `${pkg.name}: ${pkg.tagline} ${pkg.price}. ${pkg.priceNote}.`).join(' ') + ' Each higher tier includes the previous package. We confirm scope and pricing before work begins.' },
      { q: 'Are monthly support and software included in the setup fee?', a: 'Monthly support is optional and priced separately from initial setup. Software subscriptions and third-party costs are also separate and disclosed in your scope. Business Accelerator includes 30-day implementation support; Business OS includes 60-day implementation support.' },
      { q: 'Is AI development included in the business packages?', a: 'Dataset development, model training, fine-tuning, custom AI knowledge systems, and AI deployment are offered through Concepts AI Lab. These projects are custom-scoped and quoted separately.' },
      { q: 'How much does a full business build cost?', a: 'Every build is custom-quoted after your discovery call. Pricing depends on scope — brand only vs. full stack. We are transparent about costs before you commit.' },
      { q: 'What does "Hire Me For The Day" include?', a: 'A flat daily rate gets you one full focused day of execution: admin, VA tasks, content batching, light cleaning, setup work, or research. Whatever moves the needle most.' },
      { q: 'Do you offer payment plans?', a: 'Yes. We can structure milestone-based payments for larger builds so you are not paying everything upfront.' },
      { q: 'Can I start with just one service and add more later?', a: 'Absolutely. Many clients start with a brand kit or launch kit, then upgrade to full builds once revenue comes in.' },
    ],
  },
  {
    category: 'Process & Delivery',
    questions: [
      { q: 'How long does a full build take?', a: 'Most complete business builds take 3-5 weeks from blueprint to launch. Smaller projects like brand kits or launch kits can be done in 1-2 weeks.' },
      { q: 'Will I own everything you build?', a: 'Yes. Every login, file, asset, and system is yours. No vendor lock-in. You can leave anytime — but you will not want to.' },
      { q: 'What happens after launch?', a: 'We do not disappear. Ongoing growth support, monthly management, VA retainers, and optimization are all available. No ghosting — ever.' },
      { q: 'Do you provide training?', a: 'Yes. Every build includes walkthrough training so you know exactly how to use and manage everything we create.' },
    ],
  },
  {
    category: 'Local & Logistics',
    questions: [
      { q: 'Do you only work in Florida?', a: 'Florida is our home base, but we serve clients across Northwest Florida and remotely nationwide. Cleaning and in-person services are Northwest Florida area.' },
      { q: 'Can you clean my office?', a: 'Yes. We offer professional commercial cleaning — deep cleans, recurring maintenance, post-construction, and move-in/out cleans. Florida and nearby areas.' },
      { q: 'Do you meet in person?', a: 'For local clients, absolutely. We can meet at your location, a coffee shop, or our workspace. Remote clients get the same level of attention via Zoom.' },
    ],
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqSections.flatMap((section) =>
    section.questions.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    }))
  ),
};

export default function FaqPage() {
  return (
    <div className="bg-[#ffffff]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        label="FAQ"
        title="Straight Answers. No BS."
        subtitle="Everything you need to know about working with Concepts On Concepts. If your question is not here, book a free call and ask directly."
      />

      {/* FAQ Sections */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          {faqSections.map((section) => (
            <div key={section.category} className="mb-16 last:mb-0">
              <h2 className="headline-font mb-6 text-2xl font-black text-[#f22f46]">{section.category}</h2>
              <div className="space-y-3">
                {section.questions.map((faq) => (
                  <details key={faq.q} className="group rounded-2xl border border-[#f22f46]/10 bg-white shadow-sm transition-all hover:shadow-md">
                    <summary className="cursor-pointer list-none px-6 py-5 text-base font-semibold text-[#1a1a1a]">
                      <span className="flex items-center justify-between">
                        {faq.q}
                        <span className="ml-4 text-[#f22f46] transition-transform group-open:rotate-45">+</span>
                      </span>
                    </summary>
                    <p className="px-6 pb-5 text-[#1a1a1a]/70 leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-[#ffffff] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-[#f22f46] md:text-5xl">Still Have Questions?</h2>
          <p className="mt-4 text-lg text-[#1a1a1a]/70">The fastest answer is a free call. No pressure, no pitching — just real talk.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white">Book Free Discovery Call</Link>
            <Link href="/services" className="btn-lift rounded-full border-2 border-[#f22f46] px-8 py-4 font-bold text-[#f22f46] hover:bg-[#f22f46] hover:text-white">Browse Services</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
