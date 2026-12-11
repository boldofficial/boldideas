export interface ServiceDetail {
    title: string;
    description: string;
}

export interface ServicePillar {
    slug: string;
    title: string;
    shortTitle: string;
    subtitle: string;
    intro: string;
    description: string;
    iconName: 'monitor-smartphone' | 'bot' | 'workflow';
    /** The matching entry in the package builder (src/data/catalog.ts). */
    catalogSlug: string;
    heroImage: string;
    whoItIsFor: string[];
    coreFeatures: ServiceDetail[];
    benefits: string[];
    faq: { question: string; answer: string }[];
}

export const servicePillars: ServicePillar[] = [
  {
    slug: 'websites',
    catalogSlug: 'websites',
    title: 'Website Development',
    shortTitle: 'Websites',
    subtitle: 'A sharper front door for your business',
    intro: 'Professional websites with clear messaging, fast pages, trust signals and lead capture built into every path.',
    description: 'Your website is your most visible business asset. We build conversion-focused websites with clear service pages, SEO foundations and custom admin dashboards that help businesses look established and capture better leads.',
    iconName: 'monitor-smartphone',
    heroImage: '/images/bold-ideas-innovations-hero.png',
    whoItIsFor: [
      'Brands that need a high-converting digital presence that reflects their quality',
      'Businesses requiring custom dashboards, client portals, or internal admin panels',
      'Innovators who need bespoke digital tools that off-the-shelf software does not offer',
    ],
    coreFeatures: [
      { title: 'Conversion-Focused Design', description: 'Clear messaging, strategic CTAs, trust signals, and mobile-first layouts engineered to guide visitors toward booking, calling, or inquiring.' },
      { title: 'Custom Admin Dashboards', description: 'Bespoke backend interfaces that consolidate CRM, project tracking, reporting, and team management into one clean command center.' },
      { title: 'Client Portals', description: 'Secure, branded portals where clients can view project status, share files, review invoices and message you, so fewer emails go back and forth.' },
      { title: 'SEO Foundations', description: 'Optimized page structures, schema and metadata that help your business show up in search and AI overviews.' },
    ],
    benefits: [
      'A professional, high-impact brand presence that converts more visitors into customers',
      'Clear performance insights and operational control through custom dashboards',
      'Works properly on phones, tablets and desktops, in every major browser',
      'Custom tools that eliminate the need for 3–5 disconnected software subscriptions',
    ],
    faq: [
      { question: 'How long does it take to build a website?', answer: 'A standard website takes 2–3 weeks from kickoff to launch. More complex projects with custom dashboards or client portals may take 4–6 weeks. We scope each engagement clearly before starting.' },
      { question: 'Can you redesign my existing website?', answer: 'Yes. We can work with your current domain, hosting and tools, redesigning the visual direction, improving the information architecture, and adding conversion elements without rebuilding from scratch.' },
      { question: 'Do you build e-commerce websites?', answer: 'Yes. We build e-commerce sites on high-performance platforms with product catalogs, checkout flows, inventory management, and payment processing integrated.' },
      { question: 'Will my website work on mobile devices?', answer: 'Every site we build is mobile-first. We design and test across phones, tablets, and desktops to ensure a consistent experience regardless of how your customers browse.' },
    ],
  },
  {
    slug: 'ai-agents',
    catalogSlug: 'ai-receptionist',
    title: 'AI Agents',
    shortTitle: 'AI Agents',
    subtitle: 'Helpful automation customers can feel',
    intro: 'AI assistants that answer common questions, qualify leads, collect details, and route requests before your team touches them.',
    description: 'Stop losing leads after hours. Our AI agents handle website chat, sales intake, and support triage. They answer FAQs, qualify prospects and send hot leads straight to your team. We can also train your staff to use AI tools in their daily work.',
    iconName: 'bot',
    heroImage: '/images/bold-ideas-innovations-hero.png',
    whoItIsFor: [
      'Service providers who depend on consistent lead flow from their website',
      'Small teams overwhelmed by repetitive questions and manual follow-up',
      'Business owners who want AI skills they can use straight away',
    ],
    coreFeatures: [
      { title: 'AI Website Chat & Intake', description: 'Website assistants that answer FAQs, qualify leads, collect contact details, and route requests, so your team only spends time on qualified leads.' },
      { title: 'Lead Qualification & Scoring', description: 'AI that asks qualifying questions, scores leads by intent, and books hot prospects into your calendar before your team gets involved.' },
      { title: 'AI Productivity Training', description: 'Hands-on sessions for email triage, calendar management, document drafting, and research using the latest AI tools.' },
      { title: 'Custom Prompt Libraries', description: 'We build and test custom prompts tailored to your industry, voice, and recurring tasks so the AI writes like your business and handles your real tasks.' },
    ],
    benefits: [
      'Capture and qualify leads 24/7, including when your team is busy with customers',
      'Reduce response time from hours to seconds, improving conversion rates',
      'Equip your team with durable AI skills that compound over time',
      'Reduce repetitive administrative tasks and reclaim hours every week',
    ],
    faq: [
      { question: 'How is an AI agent different from a chatbot?', answer: 'A basic chatbot follows scripted rules. Our AI agents use large language models to understand context, answer nuanced questions, qualify leads, and route conversations to the right person. We review real conversations and adjust them as we go.' },
      { question: 'Can the AI agent book meetings directly?', answer: 'Yes. The agent can check availability, schedule appointments, send calendar invites and confirm bookings without your team stepping in.' },
      { question: 'Do I need technical skills to manage the AI agent?', answer: 'No. We set up, train, and monitor the agent for you. You review lead summaries and transcripts in a simple dashboard. We handle the technical side.' },
      { question: 'Can the AI agent integrate with my existing CRM?', answer: 'Yes. The agent connects with your CRM, email, and calendar tools to create leads, log conversations, and trigger follow-up sequences automatically.' },
    ],
  },
  {
    slug: 'workflow-automation',
    catalogSlug: 'automation',
    title: 'Workflow Automation',
    shortTitle: 'Automation',
    subtitle: 'Connected tools behind the scenes',
    intro: 'Workflows that connect forms, inboxes, calendars, CRMs, documents, and reports so follow-up does not fall through.',
    description: 'Your website, CRM, inbox, and calendar should work as one system. We build connected automations for form submissions, lead routing, booking updates, pipeline stages, task creation, document generation, and performance reporting, so your team spends less time on data entry.',
    iconName: 'workflow',
    heroImage: '/images/bold-ideas-innovations-hero.png',
    whoItIsFor: [
      'Businesses where staff manually copy data from forms into spreadsheets or CRMs',
      'Operations teams that want to reduce human error in order intake, invoicing, and routing',
      'Growing companies that need scalable systems before headcount catches up',
    ],
    coreFeatures: [
      { title: 'CRM & Lead Routing', description: 'New leads are automatically created in your CRM, tagged by source and intent, and assigned to the right team member or pipeline stage.' },
      { title: 'Smart Follow-Up Sequences', description: 'AI-triggered email and SMS sequences that react to what a lead does: booking a call, downloading a guide, or going quiet after a quote.' },
      { title: 'Invoice & Payment Nudges', description: 'Automated reminders for upcoming and overdue invoices, with payment confirmation and receipts, so nobody has to chase payments by hand.' },
      { title: 'Real-Time Dashboard & Alerts', description: 'Dashboard that tracks every automated flow, alerts you to failures, and provides weekly summaries of time saved and leads processed.' },
    ],
    benefits: [
      'Eliminate repetitive manual tasks that drain team productivity',
      'Reduce speed-to-lead from hours to seconds, improving conversion rates',
      'Scale your operations without proportionally scaling overhead or headcount',
      'Improve data accuracy by removing manual entry errors from your systems',
    ],
    faq: [
      { question: 'What tools can you connect?', answer: 'We connect CRMs (HubSpot, Salesforce, Pipedrive), email (Gmail, Outlook), calendars (Google, Office 365), payment processors (Stripe, Square), form builders, and more. If it has an API, we can connect it.' },
      { question: 'How long does automation setup take?', answer: 'Simple automations take a few days. Full CRM integrations with multi-step workflows typically take 1–2 weeks, including testing and team training.' },
      { question: 'What if I already use a CRM or automation tool?', answer: 'We work with the tools you already have, improving the automations inside them or connecting them to fill gaps. We do not force you to replace tools that are working.' },
      { question: 'Can you automate invoice and payment processes?', answer: 'Yes. We set up automated invoice generation, payment reminders, receipt delivery, and reconciliation tracking, so less time goes on chasing and matching payments.' },
    ],
  },
];
