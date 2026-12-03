import Link from 'next/link';
import { EmailDraftForm } from '@/components/email-draft-form';
import type { Metadata } from 'next';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { services } from '@/lib/services';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/contact" },
  title: 'Contact',
  description: 'Tell Concepts On Concepts what you are building or where you need a hand. Based in Pace, Florida and available remotely.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#ffffff] text-[#1a1a1a]">
      <section className="relative isolate overflow-hidden bg-[#191817] px-6 pb-14 pt-32 text-white md:pb-20" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center 38%', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#e3bd54]">Let’s talk about the work</p><h1 className="mt-5 max-w-4xl text-5xl font-black uppercase leading-[.9] tracking-[-.05em] md:text-7xl">What are you<br /><span className="text-[#f22f46]">trying to make happen?</span></h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Send a few details and we’ll follow up to understand the fit, timing, and a useful next step.</p></div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[.75fr_1.25fr] md:py-20">
        <aside className="space-y-4">
          <a href="mailto:hello@conceptsonconcepts.net" className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-black/5"><Mail className="h-5 w-5 text-[#f22f46]" /><span><b className="block">Email</b><span className="mt-1 block text-sm text-[#1a1a1a]/65">hello@conceptsonconcepts.net</span></span></a>
          <a href="tel:+1-850-604-4705" className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-black/5"><Phone className="h-5 w-5 text-[#f22f46]" /><span><b className="block">Call or text</b><span className="mt-1 block text-sm text-[#1a1a1a]/65">(850) 604-4705</span></span></a>
          <div className="flex gap-4 rounded-2xl bg-[#f3f4f6] p-5"><MapPin className="h-5 w-5 text-[#f22f46]" /><span><b className="block">Based in Pace, Florida</b><span className="mt-1 block text-sm text-[#1a1a1a]/65">Local work and remote projects.</span></span></div>
          <Link href="/book" className="flex items-center justify-between rounded-2xl bg-[#191817] p-5 font-bold text-white">Request a discovery call <ArrowRight className="h-5 w-5" /></Link>
        </aside>
        <EmailDraftForm subject="Project enquiry" className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 md:p-9">
          <h2 className="text-2xl font-black">Send a project note</h2><p className="mt-2 text-sm text-[#1a1a1a]/60">Your email app will open with your message addressed to us.</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold">Name *<input required name="name" autoComplete="name" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Your name" /></label>
            <label className="text-sm font-bold">Email *<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="you@example.com" /></label>
            <label className="text-sm font-bold">Phone<input type="tel" name="phone" autoComplete="tel" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Optional" /></label>
            <label className="text-sm font-bold">Business<input name="business" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="Optional" /></label>
            <label className="text-sm font-bold sm:col-span-2">Service you’re interested in<select name="service" defaultValue="" className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 font-normal outline-none focus:border-[#f22f46]"><option value="">Choose one or leave blank</option>{services.map((service) => <option key={service.slug} value={service.current}>{service.current}</option>)}<option>Not sure yet</option></select></label>
            <label className="text-sm font-bold sm:col-span-2">What do you need? *<textarea required name="message" rows={5} className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#f22f46]" placeholder="A little context helps us come prepared." /></label>
          </div>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#f22f46] px-6 py-4 font-bold text-white transition hover:bg-[#db2038]">Continue to email <ArrowRight className="h-5 w-5" /></button>
        </EmailDraftForm>
      </section>
    </div>
  );
}
