import Image from 'next/image';
import {
  FaqAccordion,
  FinalDualCta,
  RelatedServices,
  ServiceHero,
} from './service-shell';
import { localSeoImages } from './location-image-data';
import { JsonLd, serviceSchema, breadcrumbSchema } from '@/lib/schema';

type ServiceSection = {
  title: string;
  bullets: string[];
};

type ServiceTemplateProps = {
  current: string;
  title: string;
  subtitle: string;
  quote: string;
  sections: ServiceSection[];
  related: Array<{ href: string; label: string }>;
  faqs: Array<{ q: string; a: string }>;
  slug?: string;
  serviceDescription?: string;
  price?: string;
};

export function ServicePageTemplate({
  current,
  title,
  subtitle,
  quote,
  sections,
  related,
  faqs,
  slug,
  serviceDescription,
  price,
}: ServiceTemplateProps) {
  const heroImage = localSeoImages[0];
  const galleryImages = localSeoImages.slice(1, 5);

  return (
    <>
      {slug && (
        <>
          <JsonLd
            data={serviceSchema({
              name: current,
              description: serviceDescription || subtitle,
              slug,
              price,
            })}
          />
          <JsonLd
            data={breadcrumbSchema([
              { name: 'Home', href: '/' },
              { name: 'Services', href: '/services' },
              { name: current, href: `/services/${slug}` },
            ])}
          />
        </>
      )}
      <ServiceHero current={current} title={title} subtitle={subtitle} />

      <section className="mx-auto mt-10 w-full max-w-7xl px-6">
        <figure className="overflow-hidden rounded-3xl border border-rose-200 bg-white/80 p-3 backdrop-blur">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            width={1400}
            height={800}
            className="h-72 w-full rounded-2xl object-cover md:h-96"
          />
          <figcaption className="px-2 pb-1 pt-3 text-sm font-medium text-rose-900/80">{heroImage.caption}</figcaption>
        </figure>
      </section>

      <section className="mx-auto mt-14 w-full max-w-7xl px-6">
        <p className="rounded-2xl border border-rose-200 bg-rose-100/70 p-6 text-lg font-semibold text-[#f22f46]">
          {quote}
        </p>
      </section>

      <section className="mx-auto mt-12 w-full max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-rose-200 bg-white/70 p-6 backdrop-blur"
            >
              <h2 className="text-xl font-black text-[#f22f46]">{section.title}</h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-rose-900/80">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[#f22f46]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-7xl px-6">
        <h2 className="text-2xl font-black text-[#f22f46]">Local Project Visuals</h2>
        <p className="mt-2 text-sm text-rose-900/80">
          SEO-ready image assets with location-rich metadata for Pace, FL and surrounding markets.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <figure key={image.src} className="rounded-2xl border border-rose-200 bg-white/80 p-2">
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={540}
                className="h-36 w-full rounded-xl object-cover"
              />
              <figcaption className="px-1 pb-1 pt-2 text-xs font-medium text-rose-900/80">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <RelatedServices links={related} />
      <FaqAccordion items={faqs} />
      <FinalDualCta />
    </>
  );
}
