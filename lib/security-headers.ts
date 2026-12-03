export function securityHeaders(development: boolean) {
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' ${development ? "'unsafe-eval' " : ''}https://www.googletagmanager.com https://www.google-analytics.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
    "font-src 'self'",
    `connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://*.supabase.co wss://*.supabase.co${development ? ' ws://localhost:* ws://127.0.0.1:*' : ''}`,
    "frame-src 'self' https://www.googletagmanager.com https://calendly.com",
    "object-src 'none'", "frame-ancestors 'self'", "base-uri 'self'", "form-action 'self' mailto:",
  ].join('; ')
  return [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
    { key: 'Content-Security-Policy', value: csp },
    ...(!development ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }] : []),
  ]
}
