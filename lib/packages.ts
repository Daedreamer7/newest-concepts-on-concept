export type BusinessPackage = {
  slug: string;
  number: string;
  name: string;
  stage: string;
  tagline: string;
  price: string;
  priceNote: string;
  audience: string;
  includes: string | null;
  features: string[];
  outcome: string;
};

export const businessPackages: BusinessPackage[] = [
  {
    slug: 'business-reset',
    number: '01',
    name: 'Business Reset',
    stage: 'Establish',
    tagline: 'Get your business in order.',
    price: '$497',
    priceNote: 'One-time setup · Illustrative pricing',
    audience: 'New businesses and businesses that need a professional foundation.',
    includes: null,
    features: [
      'Business website or landing page',
      'Contact and inquiry forms',
      'Google Business Profile setup assistance',
      'Professional business email setup guidance',
      'Basic customer tracking spreadsheet',
      'Social media business profile setup',
      'Business organization checklist',
    ],
    outcome: 'Your business looks professional and customers have a clear way to find and contact you.',
  },
  {
    slug: 'business-builder',
    number: '02',
    name: 'Business Builder',
    stage: 'Organize',
    tagline: 'Build a business that runs smoother.',
    price: '$997',
    priceNote: 'One-time setup · Illustrative pricing',
    audience: 'Established small businesses that are struggling to stay organized.',
    includes: 'Business Reset',
    features: [
      'CRM setup',
      'Customer and lead database',
      'Sales pipeline',
      'Estimate and quote tracking',
      'Automated inquiry notifications',
      'Follow-up email templates',
      'Appointment and task management',
      'Basic reporting dashboard',
    ],
    outcome: 'Fewer lost leads, better organization, and more consistent customer follow-up.',
  },
  {
    slug: 'business-accelerator',
    number: '03',
    name: 'Business Accelerator',
    stage: 'Grow',
    tagline: 'Turn activity into growth.',
    price: '$1,997',
    priceNote: 'One-time setup · Illustrative pricing',
    audience: 'Businesses ready to increase leads, improve sales, and streamline operations.',
    includes: 'Business Builder',
    features: [
      'Advanced CRM configuration',
      'Lead capture automation',
      'Automated follow-up sequences',
      'Customer onboarding workflow',
      'Marketing campaign foundation',
      'Review request automation',
      'Sales performance dashboard',
      'Business process documentation',
      '30-day implementation support',
    ],
    outcome: 'A more organized sales and marketing operation designed to support growth.',
  },
  {
    slug: 'business-os',
    number: '04',
    name: 'Business OS',
    stage: 'Scale',
    tagline: 'Your business. Connected.',
    price: '$3,997+',
    priceNote: 'Starting project price · Custom scope',
    audience: 'Businesses ready for a more complete digital operating infrastructure.',
    includes: 'Business Accelerator',
    features: [
      'Custom business dashboard',
      'Employee access and permissions',
      'Customer portal',
      'Quote and proposal workflows',
      'Document management',
      'Advanced workflow automation',
      'Integrations between business tools',
      'Custom operational reporting',
      '60-day implementation support',
    ],
    outcome: 'A connected digital environment that helps the business operate, manage customers, and scale.',
  },
];

export const monthlySupport = [
  { slug: 'website-maintenance', name: 'Website maintenance', price: '$49' },
  { slug: 'crm-management', name: 'CRM management', price: '$99' },
  { slug: 'automation-monitoring', name: 'Automation monitoring', price: '$149' },
  { slug: 'business-systems-support', name: 'Business systems support', price: '$249' },
  { slug: 'business-operations-support', name: 'Full business operations support', price: '$399+' },
];

export const aiLabServices = [
  {
    slug: 'dataset-development',
    name: 'Dataset Development',
    features: ['Data collection', 'Data cleaning', 'Data labeling and annotation', 'Data classification', 'Dataset formatting', 'Training and validation datasets'],
  },
  {
    slug: 'ai-model-training',
    name: 'AI Model Training',
    features: ['Supervised learning', 'Unsupervised learning', 'Model training and validation', 'Model performance optimization', 'Evaluation and benchmarking'],
  },
  {
    slug: 'ai-fine-tuning',
    name: 'AI Fine-Tuning',
    features: ['Open-source model customization', 'LoRA and QLoRA', 'Domain-specific training', 'Instruction tuning', 'Model evaluation'],
  },
  {
    slug: 'ai-knowledge-systems',
    name: 'Custom AI Knowledge Systems',
    features: ['Retrieval-Augmented Generation (RAG)', 'Business knowledge bases', 'Document intelligence', 'Product catalog intelligence', 'Private company AI assistants'],
  },
  {
    slug: 'ai-deployment-integration',
    name: 'AI Deployment & Integration',
    features: ['Model hosting', 'API development', 'AI application integration', 'Monitoring', 'Performance testing', 'Model updates'],
  },
];
