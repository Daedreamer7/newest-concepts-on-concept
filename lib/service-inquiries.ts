import { aiLabServices, businessPackages, monthlySupport } from './packages';
import { services } from './services';

export const inquiryGroups = [
  { label: 'Business packages', options: businessPackages },
  { label: 'Monthly support', options: monthlySupport },
  { label: 'Concepts AI Lab', options: aiLabServices },
  {
    label: 'Individual services',
    options: [
      ...services.map((service) => ({ slug: service.slug, name: service.current })),
      { slug: 'focused-workday', name: 'Focused workday ($497)' },
      { slug: 'not-sure', name: 'Not sure yet' },
    ],
  },
];

export function getInquirySelection(value: string | string[] | undefined): string {
  if (typeof value !== 'string') return '';
  return inquiryGroups.flatMap((group) => group.options)
    .find((option) => option.slug === value || option.name === value)?.name ?? '';
}
