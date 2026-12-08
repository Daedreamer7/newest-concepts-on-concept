import Link from 'next/link';
import { EmailDraftForm } from '@/components/email-draft-form';
import { ServiceInquiryOptions } from '@/components/service-inquiry-options';
import { getInquirySelection } from '@/lib/service-inquiries';
import type { Metadata } from 'next';
import { ArrowRight, CalendarDays, Check, Clock3, Mail } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/book" },
  title: 'Start a Concept',
  description: 'Tell us what you are working on and request a discovery call. We confirm timing personally by email.',
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const selectedService = getInquirySelection((await searchParams).service);
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      <section className="relative isolate overflow-hidden bg-[#191817] px-6 pb-14 pt-32 text-white md:pb-20" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center top', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-7xl -translate-y-10 md:-translate-y-16">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Start with the real version</p>
          <h1 className="mt-5 max-w-5xl text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">Tell us what needs<br /><span className="text-[#f22f46]">to happen next.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Share a little context and a good time to talk. We’ll review your note and reply by email to confirm a time and next steps.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[.72fr_1.28fr] md:py-20">
        <aside className="space-y-5">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5"><CalendarDays className="h-6 w-6 text-[#f22f46]" /><h2 className="mt-4 text-xl font-black">A clear first conversation</h2><p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">We’ll learn what you’re aiming for, look at the immediate priorities, and decide on a practical next step together.</p></div>
          <div className="rounded-2xl bg-[#f3f4f6] p-6"><Clock3 className="h-6 w-6 text-[#f22f46]" /><h2 className="mt-4 text-xl font-black">Scheduling is confirmed by a person</h2><p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]/65">Send your preferred day and time zone. This request does not reserve a calendar slot; we’ll confirm by email.</p></div>
          <p className="px-1 text-sm text-[#1a1a1a]/65">Prefer email? <a href="mailto:hello@conceptsonconcepts.net" className="font-bold text-[#f22f46] underline">hello@conceptsonconcepts.net</a></p>
        </aside>
        <EmailDraftForm subject="Discovery call request" className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 md:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold">First name *<input required name="firstName" autoComplete="given-name" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Your first name" /></label>
            <label className="text-sm font-bold">Last name *<input required name="lastName" autoComplete="family-name" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Your last name" /></label>
            <label className="text-sm font-bold">Email *<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="you@example.com" /></label>
            <label className="text-sm font-bold">Phone<input type="tel" name="phone" autoComplete="tel" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Optional" /></label>
            <label className="text-sm font-bold sm:col-span-2">What kind of help are you looking for? *<select required name="service" key={selectedService} defaultValue={selectedService} className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 font-normal outline-none focus:border-[#f22f46]"><option value="" disabled>Select a service</option><ServiceInquiryOptions /></select></label>
            <label className="text-sm font-bold">Preferred date<input type="date" name="preferredDate" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" /></label>
            <label className="text-sm font-bold">Preferred time and time zone<input name="preferredTime" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Afternoon, Central Time" /></label>
            <label className="text-sm font-bold sm:col-span-2">A little about the project<textarea required name="message" rows={5} className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="What are you trying to build, improve, or get off your plate?" /></label>
          </div>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#f22f46] px-6 py-4 font-bold text-white transition hover:bg-[#db2038]">Prepare call request <ArrowRight className="h-5 w-5" /></button>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-relaxed text-[#1a1a1a]/55"><Mail className="h-4 w-4 shrink-0" />Your email app will open with your request addressed to us. Sending it is the final step.</p>
        </EmailDraftForm>
      </section>
      <section className="border-t border-black/10 px-6 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[#1a1a1a]/65 sm:flex-row"><span><Check className="mr-2 inline h-4 w-4 text-[#f22f46]" />No payment is taken through this request form.</span><Link href="/services" className="font-bold text-[#f22f46]">Review all services <ArrowRight className="ml-1 inline h-4 w-4" /></Link></div></section>
    </div>
  );
}
