import { aiLabServices } from './packages';

export type ServiceSection = {
  title: string;
  bullets: string[];
};

export type ServiceData = {
  slug: string;
  current: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  quote: string;
  serviceDescription: string;
  price?: string;
  heroImage: string;
  sections: ServiceSection[];
  related: Array<{ href: string; label: string }>;
  faqs: Array<{ q: string; a: string }>;
};

export const services: ServiceData[] = [
  {
    slug: 'ai-lab',
    current: 'Concepts AI Lab',
    metaTitle: 'Concepts AI Lab — Data, Intelligence & Development',
    metaDescription: 'Dataset development, AI model training, fine-tuning, custom knowledge systems, and deployment for business. Scope an AI project with Concepts On Concepts.',
    title: 'Data. Intelligence. Development.',
    subtitle: 'We build, train, customize, and deploy intelligent systems. Start with your business problem, your data, and a clear plan for evaluating the result.',
    quote: 'Build the AI that businesses use.',
    serviceDescription: 'AI development services including dataset engineering, model training, fine-tuning, retrieval-augmented knowledge systems, deployment, and integration.',
    heroImage: '/concepts-workflow-visual.png',
    sections: aiLabServices.map((service) => ({ title: service.name, bullets: service.features })),
    related: [
      { href: '/book?service=ai-lab', label: 'Scope an AI Lab project' },
      { href: '/pricing#business-packages', label: 'Business Solutions packages' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
    ],
    faqs: [
      { q: 'How is AI development priced?', a: 'AI Lab projects are custom-scoped separately from the Business Solutions packages. We agree on the data, deliverables, evaluation criteria, timeline, and costs before work begins. Hosting, software, and compute costs are disclosed separately.' },
      { q: 'Does every project need model training?', a: 'No. A knowledge system can retrieve relevant company information without retraining a model. We can start with existing models, retrieval, or fine-tuning depending on the task and available data.' },
      { q: 'Can you build around our industry information?', a: 'Yes. We can scope systems around product catalogs, specifications, company documents, and business workflows. Discovery establishes what data is available and how the system will be evaluated.' },
    ],
  },
  {
    slug: 'business-builds',
    current: 'Done-For-You Business Builds',
    metaTitle: 'Business Builds | Concepts On Concepts — Idea to Launch',
    metaDescription: 'Done-for-you business builds from concept to launch. Brand, website, systems, and marketing — the whole stack built for you.',
    title: 'Hand It Over. We Build the Whole Damn Business.',
    subtitle: 'You bring the idea (or spark). We deliver: brand, website, offer, systems, marketing, and launch plan. Ready to run and get paid.',
    quote: 'Turn the big idea into a business with working parts.',
    serviceDescription: 'Complete done-for-you business creation from concept to launch including branding, website, systems, marketing, and operations setup in Florida.',
    price: '9997',
    heroImage: '/pace-fl-concepts-on-concepts-brand-build-01.jpeg',
    sections: [
      {
        title: 'Full Brand Identity + Offer Creation',
        bullets: [
          'Complete logo suite, visual direction, and voice guidelines',
          'Offer creation with pricing psychology, bundles, and value ladder',
          'Core color + typography standards with high contrast',
          'Sales assets: business cards, flyers, social templates',
        ],
      },
      {
        title: 'Custom Converting Website + SEO',
        bullets: [
          'Mobile-first custom website — no templates, real builds that sell',
          'SEO foundations baked in from day one for local Florida search',
          'Landing pages optimized for conversion and lead capture',
          'Integrated with your CRM, booking, and marketing systems',
        ],
      },
      {
        title: 'Marketing Systems + Campaign Frameworks',
        bullets: [
          'TikTok/IG strategy, content calendars, and campaign rollout',
          'Short-form and direct-response channel setup',
          'Viral positioning and messaging that cuts through noise',
          'Ready to scale into paid ads when you are ready',
        ],
      },
      {
        title: 'Operations + Systems Setup',
        bullets: [
          'CRM and booking setup with practical automations',
          'Sales handoff workflow, lead follow-up logic, and pipelines',
          'Client onboarding templates and service delivery docs',
          'Simple dashboards to track pipeline and cashflow',
        ],
      },
      {
        title: 'Launch Plan + 30-Day Optimization',
        bullets: [
          '5-step process: Discovery → Blueprint → Build → Launch → Growth',
          'Launch sprint with training and handoff at every checkpoint',
          '30-day post-launch optimization sprint included',
          'You own everything — every login, file, and system. No vendor lock-in.',
        ],
      },
    ],
    related: [
      { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
      { href: '/services/branding', label: 'Branding & Brand Kits' },
      { href: '/services/marketing', label: 'Marketing Systems' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
    ],
    faqs: [
      { q: 'How quickly can this start?', a: 'Most projects kick off within a week after discovery and scope lock. You get a custom blueprint within 48 hours of your call.' },
      { q: 'Do I need a finished idea first?', a: 'No. We take raw ideas and shape them into launch-ready business structures. That is literally the point.' },
      { q: 'How much does a full build cost?', a: 'Every build is custom-quoted after your discovery call. Pricing depends on scope. We are transparent about costs before you commit.' },
      { q: 'Do you only work in Florida?', a: 'Florida is home base, but we build for clients across NW Florida and remotely nationwide.' },
      { q: 'Can I start smaller and upgrade later?', a: 'Absolutely. Many clients start with a brand kit or launch kit, then upgrade to a full build once revenue comes in.' },
    ],
  },
  {
    slug: 'assistant-services',
    current: 'Assistant & Done-For-You Services',
    metaTitle: 'Assistant Services | Concepts On Concepts — Flat-Rate Execution',
    metaDescription: 'Hire by the day or month. VA support, commercial cleaning, content production, and admin execution in Florida.',
    title: 'Instant Execution. Flat-Rate or Retainer.',
    subtitle: 'We roll up our sleeves so you can focus on growth. Hire us by the day, hour, or month for direct execution — VA, cleaning, content, or all three.',
    quote: 'Practical help for the work sitting on your list.',
    serviceDescription: 'Virtual assistant services, commercial cleaning, content production, and administrative execution available by the day or monthly retainer in Florida.',
    price: '497',
    heroImage: '/pace-fl-concepts-on-concepts-virtual-assistant-workflow-01.jpeg',
    sections: [
      {
        title: 'Hire Us For The Day',
        bullets: [
          'Flat daily rate — no surprises, no hidden fees',
          'One full focused day on whatever you need: admin, research, client outreach, setup tasks, content batching, or light cleaning',
          'Delivered same-week when possible',
          'Rapid status handoff so you know exactly what moved',
        ],
      },
      {
        title: 'Virtual / Administrative Assistant',
        bullets: [
          'Email and calendar management',
          'Client follow-ups and scheduling',
          'Data entry, research, and document prep',
          'Monthly retainers available for ongoing support',
        ],
      },
      {
        title: 'Office & Commercial Cleaning',
        bullets: [
          'Professional deep cleans for offices and commercial spaces',
          'Post-construction or move-in/out cleaning',
          'Recurring office maintenance (Florida and nearby)',
          'Before/after photos always included as proof',
        ],
      },
      {
        title: 'Content Services',
        bullets: [
          'Short-form video editing (Reels/TikTok ready)',
          'Caption writing and content calendars',
          'Basic graphics for social media and flyers',
          'Content batching days for maximum output',
        ],
      },
      {
        title: 'Retainers & Custom Packages',
        bullets: [
          'Monthly assistant retainers for predictable execution',
          'Custom split packages across ops, cleaning, and content',
          'Built to plug directly into larger builds and launch plans',
          'No ghosting — follow-up and delivery checklists on every job',
        ],
      },
    ],
    related: [
      { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
      { href: '/services/launch-kits', label: 'Service-Based Launch Kits' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'What can be done in one day?', a: 'A lot. We scope priority outcomes first, then execute a focused sprint. Admin cleanup, content batching, light cleaning, outreach — all fair game.' },
      { q: 'Can I convert day work into retainer support?', a: 'Yes. Many clients start with a day and roll into a monthly package once they see the value.' },
      { q: 'Do you provide before/after proof?', a: 'Yes, especially for cleaning and visual deliverables. Every job gets delivery checklists and documentation.' },
      { q: 'Is cleaning available outside Northwest Florida?', a: 'We cover Milton, Pensacola, and nearby communities across Northwest Florida. Ask about your location on the call.' },
      { q: 'Can this tie into a bigger build?', a: 'Absolutely. Many clients hire for a day first, then upgrade into a full business build or launch kit.' },
    ],
  },
  {
    slug: 'launch-kits',
    current: 'Service-Based Launch Kits',
    metaTitle: 'Launch Kits | Concepts On Concepts — Fast-Cash Service Launches',
    metaDescription: 'Service-based launch kits for cleaning and local businesses. Pricing, scripts, outreach, and booking — launched in weeks.',
    title: 'Fast-Cash Hustles. Launched in Weeks.',
    subtitle: 'Turn local services into real businesses with structured pricing, outreach, and booking systems that move quickly.',
    quote: 'A real offer. A clear first move. A launch plan you can use.',
    serviceDescription: 'Fast-launch kits for cleaning and local home-service businesses including pricing, scripts, outreach systems, and booking setup in Florida.',
    heroImage: '/pace-fl-concepts-on-concepts-business-launch-kit-01.jpg',
    sections: [
      {
        title: 'Launch Kit Core',
        bullets: [
          'Service package architecture and ready-to-use pricing sheets',
          'Sales scripts for calls, texts, and local outreach',
          'Flyers and local promo collateral with clear CTA paths',
          'Booking flow mapped for fewer dropped leads',
        ],
      },
      {
        title: 'Visibility Setup',
        bullets: [
          'Localized hooks and messaging for quick lead generation',
          'Lightweight landing page option for first conversions',
          'Basic brand assets to look established from day one',
          'Simple follow-up cadence for quote conversion',
        ],
      },
      {
        title: 'Scale Path',
        bullets: [
          'Ideal for side-hustlers chasing fast, practical revenue',
          'Optional done-for-you expansion into full business build',
          'Execution support add-ons through assistant services',
          'Roadmap to transition from hustle to stable operation',
        ],
      },
    ],
    related: [
      { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
      { href: '/services/branding', label: 'Branding & Brand Kits' },
      { href: '/services/marketing', label: 'Marketing Systems' },
    ],
    faqs: [
      { q: 'Which industries fit these kits?', a: 'Cleaning, pressure washing, and many local service businesses.' },
      { q: 'Can this include a website?', a: 'Yes, we can add a focused landing page for lead capture.' },
      { q: 'How soon can I start selling?', a: 'Most clients can begin outreach within days after setup.' },
    ],
  },
  {
    slug: 'websites',
    current: 'Website & Digital Presence',
    metaTitle: 'Websites | Concepts On Concepts — Built to Convert',
    metaDescription: 'Custom mobile-first websites with clear offers, strong structure, and SEO foundations. Built to sell, not just look pretty.',
    title: 'Websites Built to Convert — Not Just Look Pretty.',
    subtitle: 'Custom mobile-first builds with clear offers, strong structure, and SEO foundations baked in from launch.',
    quote: 'Your site should sell, schedule, and support operations — not sit there looking expensive.',
    serviceDescription: 'Custom mobile-first website development with SEO foundations, booking integration, and conversion optimization for businesses in Florida.',
    heroImage: '/pace-fl-concepts-on-concepts-website-dashboard-01.jpg',
    sections: [
      {
        title: 'Conversion-First Build',
        bullets: [
          'Custom pages mapped to offers and buyer intent',
          'High-clarity CTA hierarchy and form flow design',
          'Service pages built for skimmability in under 10 seconds',
          'Fast-loading structure with accessibility-first contrast',
        ],
      },
      {
        title: 'SEO + Local Presence',
        bullets: [
          'On-page structure with local relevance for Florida visibility',
          'Search-friendly metadata and service route architecture',
          'Internal linking between services and conversion points',
          'Foundation-level technical setup for future growth',
        ],
      },
      {
        title: 'Connected Stack',
        bullets: [
          'Integrated forms, booking, and follow-up pathways',
          'Portfolio and proof blocks with easy content updates',
          'Aligned with brand kit and marketing plan',
          'Ready to extend into dashboards and client portals',
        ],
      },
    ],
    related: [
      { href: '/services/branding', label: 'Branding & Brand Kits' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'Do you use templates?', a: 'No. Builds are custom around your offer and conversion goals.' },
      { q: 'Can you improve my current site instead?', a: 'Yes. We can optimize existing pages or rebuild where needed.' },
      { q: 'Will it work well on mobile?', a: 'Yes, mobile is prioritized from the first layout decisions.' },
    ],
  },
  {
    slug: 'marketing',
    current: 'Marketing Systems',
    metaTitle: 'Marketing Systems | Concepts On Concepts — Get Seen, Get Paid',
    metaDescription: 'Positioning, messaging, campaign frameworks, and content strategy that drives demand. Systems, not just posts.',
    title: 'Get Seen. Get Paid. Systems, Not Just Posts.',
    subtitle: 'We build positioning, message architecture, and campaign frameworks that drive demand without chaos.',
    quote: 'From short-form hooks to conversion paths, every move ties back to revenue.',
    serviceDescription: 'Marketing systems including positioning, messaging, campaign frameworks, content strategy, and social media management for businesses in Florida.',
    heroImage: '/pace-fl-concepts-on-concepts-marketing-system-01.jpg',
    sections: [
      {
        title: 'Positioning + Messaging',
        bullets: [
          'Offer-market alignment and clear differentiation',
          'Message hierarchy for web, social, and outbound',
          'Core hooks and angles for short-form content',
          'Brand voice consistency across channels',
        ],
      },
      {
        title: 'Campaign Structure',
        bullets: [
          'Weekly campaign rhythm and content sequence planning',
          'Frameworks for organic reach and local trust building',
          'Lead magnets and CTA pathways built for action',
          'Optional ad-ready expansion strategy',
        ],
      },
      {
        title: 'Execution Support',
        bullets: [
          'Done-with-you or done-for-you rollout options',
          'Content production support from assistant services',
          'Performance review loops and optimization check-ins',
          'Clear momentum plans after launch windows',
        ],
      },
    ],
    related: [
      { href: '/services/websites', label: 'Website & Digital Presence' },
      { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'Do you handle strategy only or execution too?', a: 'Both. We can plan, produce, and support implementation.' },
      { q: 'Can this connect to paid ads later?', a: 'Yes, the system is designed to scale into ads cleanly.' },
      { q: 'What if I have no content yet?', a: 'We build starter frameworks and production workflows fast.' },
    ],
  },
  {
    slug: 'branding',
    current: 'Branding & Brand Kits',
    metaTitle: 'Branding | Concepts On Concepts — Premium Identity Systems',
    metaDescription: 'Brand identity, visual direction, sales assets, and social templates. Look like a real company from day one.',
    title: 'Look Like a Real Company From Day One.',
    subtitle: 'We build premium identity systems so your business feels credible, sharp, and ready to sell from the first touchpoint.',
    quote: 'No side-hustle vibes. Clean, bold identity that supports higher-ticket trust.',
    serviceDescription: 'Brand identity design including logo suite, visual direction, voice guidelines, sales assets, and social media templates for businesses in Florida.',
    heroImage: '/concepts-on-concepts-brand-hero-pace-fl.jpg',
    sections: [
      {
        title: 'Identity System',
        bullets: [
          'Logo suite and visual direction built for practical use',
          'Core color + typography standards with high contrast',
          'Voice and messaging guide for consistent positioning',
          'Foundational style kit for social and sales assets',
        ],
      },
      {
        title: 'Sales Assets',
        bullets: [
          'Business cards, flyers, and one-page collateral',
          'Social templates designed for speed and consistency',
          'Offer-aligned visuals that support conversion',
          'Reusable components so content stays on-brand',
        ],
      },
      {
        title: 'Integration',
        bullets: [
          'Structured to flow directly into website and marketing builds',
          'Optional expansion into full business build package',
          'Local-first brand language for Florida credibility',
          'Clear handoff files and usage guidelines',
        ],
      },
    ],
    related: [
      { href: '/services/websites', label: 'Website & Digital Presence' },
      { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
      { href: '/services/marketing', label: 'Marketing Systems' },
    ],
    faqs: [
      { q: 'Do I get editable files?', a: 'Yes, we provide usable assets and straightforward handoff materials.' },
      { q: 'Can you match my existing visuals?', a: 'Yes, we can evolve what works or rebuild from scratch.' },
      { q: 'Is this only for new businesses?', a: 'No. Rebrands and cleanup projects are common.' },
    ],
  },
  {
    slug: 'local-seo',
    current: 'Local SEO in Florida',
    metaTitle: 'Local SEO | Concepts On Concepts — Dominate Florida Search',
    metaDescription: 'GBP optimization, review velocity, citations, and hyper-local pages for Florida service businesses. Turn visibility into clients.',
    title: 'Dominate Local Search in Florida.',
    subtitle: '2026-ready Local SEO for service businesses: GBP optimization, review velocity, citation consistency, hyper-local pages, and AI-search visibility.',
    quote: 'Make it easier for nearby customers to find and choose you.',
    serviceDescription: 'Local SEO services including Google Business Profile optimization, citation building, review management, and hyper-local content for businesses in Florida.',
    price: '997',
    heroImage: '/pace-fl-concepts-on-concepts-local-service-growth-01.jpg',
    sections: [
      {
        title: 'Google Business Profile Power',
        bullets: [
          'Claim, verify, and fully optimize GBP with complete service categories',
          'Weekly posts, photo/video cadence, and service-level updates',
          'Q&A, messaging, offer setup, and rapid response workflows',
          'Review response process within 24 hours to build trust signals',
        ],
      },
      {
        title: 'Entity + Citation Consistency',
        bullets: [
          'NAP consistency across Google, Apple, Bing, Yelp, and niche directories',
          'Citation cleanup and expansion for Florida, Pensacola, Milton, and nearby zones',
          'Schema support planning for LocalBusiness, Service, and AreaServed',
          'Stronger entity signals for map-pack and AI-answer surface area',
        ],
      },
      {
        title: 'Hyper-Local Content Strategy',
        bullets: [
          'Location-tuned service pages for Florida and surrounding markets',
          'Voice-query and AI-query copy for natural local search behavior',
          'Short-form local discovery strategy tied to GBP and service pages',
          'Internal linking plans that route traffic into high-intent CTAs',
        ],
      },
      {
        title: '30-Day Momentum Sprint',
        bullets: [
          'Week 1: GBP audit + full optimization',
          'Week 2: citation consistency + directory expansion',
          'Week 3: build 3-5 local landing pages for priority offers',
          'Week 4: review velocity campaign + insights tracking loop',
        ],
      },
    ],
    related: [
      { href: '/services/marketing', label: 'Marketing Systems' },
      { href: '/services/websites', label: 'Website & Digital Presence' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'How fast can we see movement in local search?', a: 'Most businesses start seeing stronger map visibility and query coverage in the first 30-60 days with consistent execution.' },
      { q: 'Do you only optimize for Florida?', a: 'Florida is the anchor, but we can build radius coverage for nearby cities and ZIP clusters.' },
      { q: 'Can this be bundled with business builds or monthly management?', a: 'Yes. Local SEO can be packaged into new builds or ongoing growth support.' },
    ],
  },
  {
    slug: 'operations',
    current: 'Operations & Custom Tools',
    metaTitle: 'Operations | Concepts On Concepts — Systems That Run Smooth',
    metaDescription: 'CRM setup, automations, dashboards, and workflow design. Make your business run predictably without you.',
    title: 'Make Your Business Run Smooth — Without You.',
    subtitle: 'We design practical systems for CRM, booking, workflows, automations, and custom dashboards so execution stays predictable.',
    quote: 'Less scrambling, fewer dropped tasks, and clearer visibility across your pipeline.',
    serviceDescription: 'Operations setup including CRM configuration, booking systems, workflow automation, and custom dashboards for businesses in Florida.',
    heroImage: '/pace-fl-concepts-on-concepts-website-dashboard-02.jpeg',
    sections: [
      {
        title: 'Core Operations Setup',
        bullets: [
          'CRM structure built around your real sales flow',
          'Booking and onboarding pathways that reduce friction',
          'Automation logic for reminders, follow-ups, and handoffs',
          'Documentation so your process is repeatable',
        ],
      },
      {
        title: 'Custom Tools',
        bullets: [
          'Supabase-powered dashboards for lead and job tracking',
          'Client portal patterns for status visibility',
          'Simple data views for revenue and performance checkpoints',
          'Tailored workflows for your operating model',
        ],
      },
      {
        title: 'Operational Coaching',
        bullets: [
          'Hands-on setup support and practical implementation',
          'Team training and usage standards',
          'Iteration windows to remove bottlenecks quickly',
          'Integration with growth and marketing initiatives',
        ],
      },
    ],
    related: [
      { href: '/services/business-builds', label: 'Done-For-You Business Builds' },
      { href: '/services/websites', label: 'Website & Digital Presence' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'Can you work with my existing tools?', a: 'Yes, we usually optimize your current stack before replacing anything.' },
      { q: 'Do you build dashboards too?', a: 'Yes. We can deliver lightweight dashboards tied to your key metrics.' },
      { q: 'Will my team get training?', a: 'Yes, practical onboarding is included in implementation flows.' },
    ],
  },
  {
    slug: 'ai-builds',
    current: 'AI Assistants & Automation',
    metaTitle: 'AI Builds | Concepts On Concepts — Useful AI for Real Work',
    metaDescription: 'Custom AI assistants and workflow automation grounded in your business knowledge, tools, and approval rules.',
    title: 'AI That Knows Your Business—and Gets Work Done.',
    subtitle: 'Build practical assistants and automations around your knowledge, tools, and real workflows, with clear limits and human review where it matters.',
    quote: 'Useful AI starts with a real job to do and a clear way to check its work.',
    serviceDescription: 'Custom AI assistants, knowledge search, model integrations, and workflow automation designed around a business’s tools, data, permissions, and review requirements.',
    heroImage: '/ai-dashboard-visualization.png',
    sections: [
      {
        title: 'Business-Aware Assistants',
        bullets: [
          'Knowledge search across approved documents and reference material',
          'Task-specific assistants for support, research, operations, or sales prep',
          'Source-aware responses with clear fallbacks when information is missing',
          'Access rules that keep internal and customer-facing work separate',
        ],
      },
      {
        title: 'AI Inside Your Workflow',
        bullets: [
          'Connect AI steps to the tools and systems your team already uses',
          'Automate repetitive drafting, classification, and information handoffs',
          'Keep approvals in the loop for consequential actions',
          'Log outputs and failures so workflows can be reviewed and improved',
        ],
      },
      {
        title: 'Tested, Shipped, and Handed Over',
        bullets: [
          'Define success cases and edge cases before choosing a model',
          'Test answer quality, permissions, and failure handling',
          'Document operating costs, limits, and ownership',
          'Give your team a practical handoff and iteration plan',
        ],
      },
    ],
    related: [
      { href: '/services/data-systems', label: 'Data Systems & Analytics' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
      { href: '/services/websites', label: 'Website & Digital Presence' },
    ],
    faqs: [
      { q: 'Can an assistant use our internal documents?', a: 'Yes. We can build retrieval over approved sources and define who can access which information.' },
      { q: 'Will AI take actions without review?', a: 'That depends on the workflow. We agree on approval points and permissions before anything is connected.' },
      { q: 'Do we need a custom model?', a: 'Usually not. We start with the simplest model and retrieval setup that meets the use case.' },
    ],
  },
  {
    slug: 'data-systems',
    current: 'Data Systems & Analytics',
    metaTitle: 'Data Systems | Concepts On Concepts — Clear, Useful Reporting',
    metaDescription: 'Connect business data, build reliable pipelines, and create dashboards that answer the questions your team acts on.',
    title: 'Turn Scattered Data Into Clear Decisions.',
    subtitle: 'Bring your business information together with dependable integrations, useful reporting, and dashboards built around the decisions you need to make.',
    quote: 'A dashboard is only useful when the numbers are trusted and the next step is clear.',
    serviceDescription: 'Business data systems including source integrations, data modeling, automated pipelines, metric definitions, and analytics dashboards for operational and growth decisions.',
    heroImage: '/property-management-dashboard.png',
    sections: [
      {
        title: 'A Reliable Data Foundation',
        bullets: [
          'Map the systems and spreadsheets your business depends on',
          'Define consistent records, identifiers, and metric meanings',
          'Clean up duplicates and gaps that undermine reporting',
          'Set access and retention rules appropriate to the data',
        ],
      },
      {
        title: 'Connected, Repeatable Pipelines',
        bullets: [
          'Integrate approved sources through APIs, exports, or scheduled syncs',
          'Automate repeatable data preparation and validation',
          'Track freshness and surface failed updates',
          'Document how information moves from source to report',
        ],
      },
      {
        title: 'Dashboards That Answer Real Questions',
        bullets: [
          'Build views for revenue, leads, delivery, operations, or retention',
          'Show trends and exceptions instead of decorative vanity metrics',
          'Make reports readable across desktop and mobile',
          'Give owners and teams a shared, explainable source of truth',
        ],
      },
    ],
    related: [
      { href: '/services/ai-builds', label: 'AI Assistants & Automation' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
      { href: '/services/growth', label: 'Ongoing Growth & Management' },
    ],
    faqs: [
      { q: 'Can you connect the tools we already use?', a: 'Yes. We assess available integrations and choose a dependable path for each source.' },
      { q: 'Can you replace our accounting or CRM system?', a: 'We usually connect and improve reporting around existing systems first; replacement is only considered when it solves a clear problem.' },
      { q: 'How do you make sure reports are accurate?', a: 'We define each metric, validate it against source records, and add freshness and failure checks to the pipeline.' },
    ],
  },
  {
    slug: 'growth',
    current: 'Ongoing Growth & Management',
    metaTitle: 'Growth & Management | Concepts On Concepts — Post-Launch Support',
    metaDescription: "Ongoing monthly support, optimization, and strategic growth planning. We don't disappear after launch.",
    title: "We Don't Disappear After Launch.",
    subtitle: 'Monthly support keeps your momentum alive with optimization, reporting, and strategic expansion planning.',
    quote: 'Launch is the start line. We stay in the work to compound results.',
    serviceDescription: 'Ongoing monthly business growth support including performance optimization, reporting, strategic planning, and marketing management in Florida.',
    price: '1997',
    heroImage: '/pace-fl-concepts-on-concepts-content-production-01.jpeg',
    sections: [
      {
        title: 'Monthly Growth Engine',
        bullets: [
          'Performance reviews across funnel, traffic, and conversion points',
          'Offer, messaging, and page optimization updates',
          'Content and campaign tuning based on response data',
          'Priority roadmap refresh every cycle',
        ],
      },
      {
        title: 'Management Layer',
        bullets: [
          'Website updates and maintenance priorities',
          'Operational efficiency checks and bottleneck removal',
          'Cross-service coordination with assistant execution teams',
          'Consistent communication and delivery follow-up',
        ],
      },
      {
        title: 'Scale Planning',
        bullets: [
          'Expansion planning for geography or offer lines',
          'Channel testing strategy for sustainable growth',
          'Forecasting inputs for smarter decision-making',
          'Built-in option to increase support depth as needed',
        ],
      },
    ],
    related: [
      { href: '/services/marketing', label: 'Marketing Systems' },
      { href: '/services/operations', label: 'Operations & Custom Tools' },
      { href: '/services/assistant-services', label: 'Assistant & Execution Services' },
    ],
    faqs: [
      { q: 'Is this only for clients who launched with you?', a: 'No. We can step into existing businesses and stabilize momentum.' },
      { q: 'What does monthly support include?', a: 'It includes strategy, optimization, and hands-on implementation support.' },
      { q: 'How long should I stay on this?', a: 'Most clients stay until systems are consistently producing predictable results.' },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
