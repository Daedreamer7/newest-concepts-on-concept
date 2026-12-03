'use client';

import Script from 'next/script';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            page_path: window.location.pathname,
            anonymize_ip: true,
            cookie_flags: 'SameSite=None;Secure',
          });
        `}
      </Script>
    </>
  );
}

// Event tracking helpers
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
}

export function trackCTA(buttonName: string, page: string) {
  trackEvent('cta_click', 'conversion', `${buttonName} - ${page}`);
}

export function trackFormSubmit(formName: string) {
  trackEvent('form_submit', 'conversion', formName);
}

export function trackPhoneClick() {
  trackEvent('phone_click', 'contact', '850-604-4705');
}

export function trackEmailClick() {
  trackEvent('email_click', 'contact', 'hello@conceptsonconcepts.net');
}
