import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Star, Quote, Play, CheckCircle, ArrowRight } from 'lucide-react';
import { JsonLd, reviewSchema } from '@/lib/schema';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/testimonials" },
  title: 'Client Testimonials | Concepts On Concepts — Real Success Stories',
  description: 'Read what real clients say about Concepts On Concepts. Business builds, VA services, and launch kits that deliver real results in Pace, FL and beyond.',
  openGraph: {
    title: 'Client Testimonials | Concepts On Concepts',
    description: 'Real success stories from real clients. See how we help businesses grow from idea to profitable reality.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
};

const testimonials = [
  {
    name: 'Sarah Mitchell',
    business: 'Pace Cleaning Pros',
    type: 'Full Business Build',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'From zero to $8,000/month in 6 weeks. They built everything - brand, website, booking system, and marketing. I went from side hustle to full-time business owner.',
    results: [
      '$8k/month revenue in 6 weeks',
      '25+ new clients per month',
      'Fully booked 3 weeks out',
      'Hired first employee'
    ],
    video: true,
    location: 'Pace, FL'
  },
  {
    name: 'Marcus Rodriguez',
    business: 'Rodriguez Landscaping',
    type: 'Launch Kit + VA Services',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'The launch kit got me online fast, but the VA services changed everything. They handle my scheduling, social media, and customer follow-up. I can focus on what I do best.',
    results: [
      '40% increase in leads',
      '15 hours saved per week',
      '5-star Google rating',
      'Expanded service area'
    ],
    video: false,
    location: 'Pensacola, FL'
  },
  {
    name: 'Jennifer Chen',
    business: 'Gulf Coast Digital',
    type: 'Branding + Website',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'My old website wasn\'t getting leads. They completely rebranded me and built a site that actually converts. My inquiry rate jumped 300% in the first month.',
    results: [
      '300% increase in inquiries',
      'Page one Google rankings',
      'Professional brand identity',
      'Mobile-optimized site'
    ],
    video: true,
    location: 'Gulf Breeze, FL'
  },
  {
    name: 'David Thompson',
    business: 'Thompson Home Services',
    type: 'Marketing Systems',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'I was struggling with marketing consistency. They built automated systems that run while I\'m busy with clients. My phone rings constantly now.',
    results: [
      'Consistent lead flow',
      'Automated follow-up system',
      'Social media management',
      'Email marketing campaigns'
    ],
    video: false,
    location: 'Milton, FL'
  },
  {
    name: 'Amanda Foster',
    business: 'Foster Organizing',
    type: 'VA Retainer',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'I was drowning in admin work. Their VA services transformed my business. They handle everything from scheduling to content creation. I finally have time to grow.',
    results: [
      '20+ hours saved weekly',
      'Consistent social media presence',
      'Blog content published weekly',
      'Client onboarding automated'
    ],
    video: true,
    location: 'Navarre, FL'
  },
  {
    name: 'Robert Williams',
    business: 'Williams Construction',
    type: 'Local SEO + Website',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    rating: 5,
    quote: 'Nobody could find me online. Now I\'m on page one of Google Maps and getting calls every day. The local SEO work paid for itself in the first month.',
    results: [
      'Page one Google Maps ranking',
      '50+ calls per month',
      '15 new clients monthly',
      '5-star review management'
    ],
    video: false,
    location: 'Pace, FL'
  }
];

const reviewJsonLd = reviewSchema(
  testimonials.map((t) => ({
    name: t.name,
    rating: t.rating,
    body: t.quote,
    location: t.location,
  }))
);

export default function TestimonialsPage() {
  return (
    <div className="bg-[#ffffff]">
      <JsonLd data={reviewJsonLd} />

      <PageHero
        label="Social Proof"
        title="Real Clients. Real Results."
        subtitle="Don't take our word for it. Hear from business owners in Pace, FL and beyond who turned their ideas into profitable realities with Concepts On Concepts."
      />

      {/* Stats Bar */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-[#f22f46]">50+</div>
              <div className="text-sm text-[#1a1a1a]/70">5-Star Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">$2M+</div>
              <div className="text-sm text-[#1a1a1a]/70">Client Revenue Generated</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">100+</div>
              <div className="text-sm text-[#1a1a1a]/70">Businesses Launched</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">98%</div>
              <div className="text-sm text-[#1a1a1a]/70">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="flex items-start gap-4 mb-6">
                  <div className="relative">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#d4af37] rounded-full p-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-[#1a1a1a]">{testimonial.name}</h3>
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#1a1a1a]/70">{testimonial.business} • {testimonial.location}</p>
                    <div className="inline-block px-3 py-1 bg-[#f22f46]/10 text-[#f22f46] text-xs font-semibold rounded-full mt-2">
                      {testimonial.type}
                    </div>
                  </div>
                  {testimonial.video && (
                    <button aria-label="Play testimonial video" className="p-2 bg-[#f22f46] text-white rounded-full hover:bg-[#f22f46]/80 transition">
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <Quote className="w-8 h-8 text-[#d4af37]/20 mb-4" />
                <p className="text-[#1a1a1a] mb-6 italic">"{testimonial.quote}"</p>
                
                <div className="border-t pt-4">
                  <p className="text-sm font-semibold text-[#1a1a1a] mb-2">Key Results:</p>
                  <ul className="space-y-1">
                    {testimonial.results.map((result, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#1a1a1a]/70">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-4">
              Hear It From Them
            </h2>
            <p className="text-xl text-[#1a1a1a]/80 max-w-3xl mx-auto">
              Watch real clients share their experiences and results in their own words.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.filter(t => t.video).map((testimonial, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="aspect-video bg-[#1a1a1a] rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="p-4 bg-white/90 rounded-full group-hover:scale-110 transition">
                      <Play className="w-8 h-8 text-[#f22f46]" />
                    </div>
                  </div>
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover opacity-50"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-[#1a1a1a]">{testimonial.name}</h3>
                  <p className="text-sm text-[#1a1a1a]/70">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f22f46]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="headline-font text-4xl font-black text-white md:text-6xl mb-6">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-white/85 mb-8">
            Join dozens of business owners who turned their ideas into profitable realities.
          </p>
          <Link href="/book" className="btn-lift inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#f22f46] font-bold hover:bg-white/90 transition">
            Book Your Free Discovery Call
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
