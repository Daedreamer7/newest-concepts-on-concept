import { siteConfig } from './site';

const BASE = siteConfig.url;

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function serviceSchema({
  name,
  description,
  slug,
  price,
  priceCurrency = 'USD',
}: {
  name: string;
  description: string;
  slug: string;
  price?: string;
  priceCurrency?: string;
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE}/services/${slug}#service`,
    name,
    description,
    url: `${BASE}/services/${slug}`,
    provider: {
      '@type': 'Organization',
      '@id': `${BASE}/#organization`,
      name: siteConfig.name,
      url: BASE,
      telephone: `+1-${siteConfig.phone}`,
      email: siteConfig.supportEmail,
    },
    areaServed: [
      { '@type': 'City', name: 'Pace', containedInPlace: { '@type': 'State', name: 'Florida' } },
      { '@type': 'City', name: 'Pensacola', containedInPlace: { '@type': 'State', name: 'Florida' } },
      { '@type': 'City', name: 'Milton', containedInPlace: { '@type': 'State', name: 'Florida' } },
      { '@type': 'City', name: 'Gulf Breeze', containedInPlace: { '@type': 'State', name: 'Florida' } },
      { '@type': 'City', name: 'Navarre', containedInPlace: { '@type': 'State', name: 'Florida' } },
    ],
    serviceType: name,
  };

  if (price) {
    schema.offers = {
      '@type': 'Offer',
      price,
      priceCurrency,
      availability: 'https://schema.org/InStock',
      url: `${BASE}/pricing`,
    };
  }

  return schema;
}

export function breadcrumbSchema(items: Array<{ name: string; href: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${BASE}${item.href}`,
    })),
  };
}

export function reviewSchema(reviews: Array<{
  name: string;
  rating: number;
  body: string;
  location?: string;
}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE}/#localbusiness`,
    name: siteConfig.name,
    url: BASE,
    telephone: `+1-${siteConfig.phone}`,
    email: siteConfig.supportEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pace',
      addressRegion: 'FL',
      postalCode: '32571',
      addressCountry: 'US',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: String(reviews.length),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.rating),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: r.body,
      ...(r.location ? { locationCreated: { '@type': 'Place', name: r.location } } : {}),
    })),
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE}/#localbusiness`,
    name: siteConfig.name,
    description: 'Business builds, virtual assistant services, launch kits, and marketing systems in Pace, Florida',
    url: BASE,
    telephone: `+1-${siteConfig.phone}`,
    email: siteConfig.supportEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pace',
      addressRegion: 'FL',
      postalCode: '32571',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '30.5985',
      longitude: '-87.1474',
    },
    openingHours: 'Mo-Fr 09:00-17:00',
    priceRange: '$$$',
    areaServed: [
      'Pace FL', 'Pensacola FL', 'Milton FL',
      'Gulf Breeze FL', 'Navarre FL', 'Santa Rosa County',
    ],
    sameAs: [
      'https://instagram.com/conceptsonconcepts',
      'https://www.tiktok.com/@conceptsonconcepts',
      'https://www.facebook.com/conceptsonconcepts',
    ],
  };
}

export function pricingSchema(offers: Array<{
  name: string;
  price: string;
  description: string;
  priceCurrency?: string;
}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Concepts On Concepts Pricing',
    description: 'Transparent pricing for business building services',
    url: `${BASE}/pricing`,
    itemListElement: offers.map((offer, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Offer',
        name: offer.name,
        price: offer.price,
        priceCurrency: offer.priceCurrency || 'USD',
        description: offer.description,
        seller: {
          '@type': 'Organization',
          name: siteConfig.name,
          url: BASE,
        },
        availability: 'https://schema.org/InStock',
      },
    })),
  };
}
