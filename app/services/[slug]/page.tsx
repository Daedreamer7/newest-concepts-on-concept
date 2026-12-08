import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WebsiteShowcase, WebsiteProcess } from '../_components/website-showcase';
import { getServiceBySlug, getAllServiceSlugs } from '@/lib/services';
import { JsonLd, serviceSchema, breadcrumbSchema } from '@/lib/schema';
import {
  FaqAccordion,
  FinalDualCta,
  RelatedServices,
  ServiceHero,
} from '../_components/service-shell';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.current,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
    alternates: {
      canonical: `https://conceptsonconcepts.net/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.current,
          description: service.serviceDescription,
          slug: service.slug,
          price: service.price,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: service.current, href: `/services/${service.slug}` },
        ])}
      />

      {slug === 'websites' ? <WebsiteShowcase /> : <>
      <ServiceHero
        current={service.current}
        title={service.title}
        subtitle={service.subtitle}
        heroImage={service.heroImage}
      />

      <section className="mx-auto mt-8 w-full max-w-7xl px-6">
        <p className="rounded-2xl border-l-4 border-[#f22f46] bg-[#f3f4f6] p-6 text-lg font-semibold text-[#1a1a1a]">
          {service.quote}
        </p>
      </section>

      </>}

      <section className="mx-auto mt-12 w-full max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {service.sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-black/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-black text-[#f22f46]">{section.title}</h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#1a1a1a]/70">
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

      {slug === 'websites' && <WebsiteProcess />}
      <RelatedServices links={service.related} />
      <FaqAccordion items={service.faqs} />
      <FinalDualCta />
    </>
  );
}
