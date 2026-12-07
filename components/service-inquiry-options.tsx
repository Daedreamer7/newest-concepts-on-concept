import { inquiryGroups } from '@/lib/service-inquiries';

export function ServiceInquiryOptions() {
  return inquiryGroups.map((group) => (
    <optgroup key={group.label} label={group.label}>
      {group.options.map((option) => <option key={option.slug} value={option.name}>{option.name}</option>)}
    </optgroup>
  ));
}
