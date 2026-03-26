import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Concepts On Concepts',
  description: 'Privacy policy for Concepts On Concepts — how we collect, use, and protect your information.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#f7f3e3]">

      <section className="bg-[#f22f46] pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="headline-font text-4xl font-black text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-white/80">Last updated: March 2026</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="prose prose-lg mx-auto max-w-3xl px-6 text-[#1a1a1a]/80">
          <h2 className="headline-font text-2xl font-black text-[#1a1a1a]">Information We Collect</h2>
          <p>
            When you contact us through our website, book a discovery call, or use our services, we may collect your name, email address, phone number, and business details you voluntarily provide.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">How We Use Your Information</h2>
          <p>We use the information you provide to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Respond to your inquiries and schedule calls</li>
            <li>Deliver the services you request</li>
            <li>Send relevant updates about your project</li>
            <li>Improve our website and service offerings</li>
          </ul>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Data Sharing</h2>
          <p>
            We do not sell, rent, or share your personal information with third parties for marketing purposes. We may share data with service providers who help us operate our business (e.g., scheduling tools, email platforms) under strict confidentiality agreements.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Cookies</h2>
          <p>
            Our website may use cookies and similar technologies for analytics and to improve your browsing experience. You can control cookie preferences through your browser settings.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Your Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal information at any time by contacting us at{' '}
            <a href="mailto:hello@conceptsonconcepts.com" className="font-semibold text-[#f22f46] hover:underline">
              hello@conceptsonconcepts.com
            </a>.
          </p>

          <h2 className="headline-font mt-10 text-2xl font-black text-[#1a1a1a]">Contact</h2>
          <p>
            Questions about this policy? Reach us at{' '}
            <a href="mailto:hello@conceptsonconcepts.com" className="font-semibold text-[#f22f46] hover:underline">
              hello@conceptsonconcepts.com
            </a>{' '}
            or visit our <Link href="/faq" className="font-semibold text-[#f22f46] hover:underline">FAQ</Link>.
          </p>
        </div>
      </section>

    </div>
  );
}
