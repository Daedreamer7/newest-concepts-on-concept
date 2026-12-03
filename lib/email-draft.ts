const labels: Record<string, string> = {
  name: 'Name', firstName: 'First name', lastName: 'Last name', email: 'Email',
  phone: 'Phone', business: 'Business', service: 'Service', preferredDate: 'Preferred date',
  preferredTime: 'Preferred time and time zone', message: 'Message',
}

export function buildEmailDraft(entries: Iterable<[string, FormDataEntryValue]>, subject: string) {
  const lines: string[] = []
  for (const [key, value] of entries) {
    if (key in labels && typeof value === 'string' && value.trim()) lines.push(`${labels[key]}: ${value.trim()}`)
  }
  const body = lines.join('\n\n')
  return { body, url: `mailto:hello@conceptsonconcepts.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` }
}
