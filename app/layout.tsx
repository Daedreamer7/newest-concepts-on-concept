import type { Metadata } from "next";
import Script from "next/script";
import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Concepts On Concepts — Build the thing. Make it work.",
    template: "%s | Concepts On Concepts"
  },
  description:
    "Branding, websites, business systems, marketing, local SEO, and execution support for ambitious small businesses. Based in Pace, Florida; available remotely.",
  keywords: [
    "business builds",
    "virtual assistant",
    "launch kits", 
    "marketing systems",
    "local SEO",
    "Pace FL",
    "business development",
    "branding",
    "website development",
    "operations management"
  ],
  authors: [{ name: "Concepts On Concepts" }],
  creator: "Concepts On Concepts",
  publisher: "Concepts On Concepts",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://conceptsonconcepts.net"),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Concepts On Concepts — Build the thing. Make it work.",
    description: "Branding, websites, business systems, marketing, local SEO, and execution support for ambitious small businesses.",
    siteName: "Concepts On Concepts",
    images: [
      {
        url: "/concepts-on-concepts-social-card.jpg",
        width: 1200,
        height: 630,
        alt: "Concepts On Concepts - Business Building Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Concepts On Concepts — Build the thing. Make it work.",
    description: "Practical business builds, digital systems, marketing, and execution support.",
    images: ["/concepts-on-concepts-social-card.jpg"],
    creator: "@conceptsonconcepts",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.PNG", type: "image/png" },
    ],
    apple: [
      { url: "/logo.PNG", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="concepts"
      className="h-full antialiased"
    >
      <head>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MLTHNTQQ');`}</Script>
      </head>
      <body className="flex min-h-full flex-col">
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MLTHNTQQ" height="0" width="0" style={{display:'none',visibility:'hidden'}}></iframe></noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://conceptsonconcepts.net/#organization",
                  name: "Concepts On Concepts",
                  url: "https://conceptsonconcepts.net",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://conceptsonconcepts.net/logo.PNG",
                    width: 512,
                    height: 512,
                  },
                  description: "Branding, websites, business systems, marketing, local SEO, and execution support in Pace, Florida and remotely.",
                  sameAs: [
                    "https://twitter.com/conceptsonconcepts",
                    "https://linkedin.com/company/conceptsonconcepts",
                    "https://facebook.com/conceptsonconcepts"
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+1-850-604-4705",
                    contactType: "customer service",
                    email: "hello@conceptsonconcepts.net",
                    availableLanguage: ["English"]
                  },
                  areaServed: {
                    "@type": "Place",
                    name: "Pace, FL"
                  }
                },
                {
                  "@type": "LocalBusiness",
                  "@id": "https://conceptsonconcepts.net/#localbusiness",
                  name: "Concepts On Concepts",
                  description: "Branding, websites, business systems, marketing, local SEO, and execution support in Pace, Florida and remotely.",
                  url: "https://conceptsonconcepts.net",
                  telephone: "+1-850-604-4705",
                  email: "hello@conceptsonconcepts.net",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Pace",
                    addressRegion: "FL",
                    postalCode: "32571",
                    addressCountry: "US"
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: "30.5985",
                    longitude: "-87.1474"
                  },
                  openingHours: "Mo-Fr 09:00-17:00",
                  priceRange: "$$$",
                  paymentAccepted: ["Cash", "Credit Card", "Check"],
                  currenciesAccepted: "USD",
                  serviceArea: [
                    "Pace FL",
                    "Pensacola FL", 
                    "Milton FL",
                    "Gulf Breeze FL",
                    "Navarre FL",
                    "Santa Rosa County"
                  ]
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://conceptsonconcepts.net/#service",
                  name: "Business Building Services",
                  description: "Complete business creation from idea to launch, including branding, website development, marketing systems, and operations setup",
                  provider: {
                    "@id": "https://conceptsonconcepts.net/#organization"
                  },
                  serviceType: [
                    "Business Development",
                    "Brand Strategy",
                    "Website Development",
                    "Marketing Systems",
                    "Virtual Assistant Services",
                    "Local SEO",
                    "Operations Management"
                  ],
                  areaServed: {
                    "@type": "Place",
                    name: "Pace, FL and surrounding areas"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://conceptsonconcepts.net/#website",
                  url: "https://conceptsonconcepts.net",
                  name: "Concepts On Concepts",
                  description: "Branding, websites, business systems, marketing, local SEO, and execution support.",
                  publisher: {
                    "@id": "https://conceptsonconcepts.net/#organization"
                  },
                }
              ]
            }),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
