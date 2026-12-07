import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/terms" },
  title: 'Terms of Service',
  description: 'Terms of service for Concepts On Concepts — the rules and guidelines for using our services.',
};

export default function TermsPage() {
  return (
    <div className="bg-[#ffffff]">

      <section className="pt-28 pb-16 text-white" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center top', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-7xl -translate-y-8 px-6 md:-translate-y-12">
          <h1 className="headline-font text-4xl font-black text-white sm:text-5xl">Terms of Service</h1>
          <p className="mt-4 text-white/80">Last updated: November 2026</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="prose prose-lg mx-auto max-w-3xl px-6 text-[#1a1a1a]/80">
          <h2 className="headline-font text-2xl font-black text-[#1a1a1a]">Agreement to Terms</h2>
          <p>
            By accessing or using the Concepts On Concepts website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Services</h2>
          <p>
            Concepts On Concepts provides business building, branding, website development, marketing systems, virtual assistant services, commercial cleaning, and related services. Specific deliverables and timelines are outlined in individual project agreements.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Ownership</h2>
          <p>
            Upon full payment, you own all deliverables created for your project — including brand assets, website code, systems, and content. There is no vendor lock-in. Concepts On Concepts retains the right to showcase work in our portfolio unless otherwise agreed.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Payment</h2>
          <p>
            Payment terms are established in your project agreement. We offer milestone-based billing for larger builds. Outstanding balances may result in paused deliverables until resolved.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Limitation of Liability</h2>
          <p>
            Concepts On Concepts provides services on an as-is basis. We are not liable for indirect, incidental, or consequential damages arising from the use of our services or deliverables. Our total liability is limited to the amount paid for the specific service in question.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Modifications</h2>
          <p>
            We may update these terms from time to time. Continued use of our services after changes constitutes acceptance of the updated terms.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Contact</h2>
          <p>
            Questions about these terms? Reach us at{' '}
            <a href="mailto:hello@conceptsonconcepts.net" className="font-semibold text-[#f22f46] hover:underline">
              hello@conceptsonconcepts.net
            </a>{' '}
            or visit our <Link href="/faq" className="font-semibold text-[#f22f46] hover:underline">FAQ</Link>.
          </p>
        </div>
      </section>

    </div>
  );
}
