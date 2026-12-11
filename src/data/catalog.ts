/**
 * The Bold Ideas price list: one base package per service, plus add-ons.
 * Edit prices here only. The pricing page, the package builder and the
 * quote request all read from this file, and the server recomputes every
 * estimate from it, so a visitor can never send in their own price.
 */

export type Currency = 'NGN' | 'USD';

/** A price in both currencies. Use 0 for "not charged". */
export interface Money {
  NGN: number;
  USD: number;
}

export interface CatalogItem {
  id: string;
  name: string;
  detail: string;
  /** Charged once. */
  oneTime: Money;
  /** Charged every month, on top of the one-time price. */
  monthly?: Money;
  /** True when the visitor can order more than one (extra pages, extra workflows). */
  perUnit?: { unitLabel: string; max: number };
}

export interface CatalogService {
  slug: string;
  name: string;
  tagline: string;
  base: CatalogItem & { includes: string[]; timeline: string };
  addOns: CatalogItem[];
  /** Shown under the estimate: what is billed separately. */
  billedSeparately: string;
}

const m = (NGN: number, USD: number): Money => ({ NGN, USD });

export const catalog: CatalogService[] = [
  {
    slug: 'websites',
    name: 'Business website',
    tagline: 'A fast, mobile-first site you can edit yourself.',
    base: {
      id: 'website-base', name: 'Website base', detail: 'Up to 5 pages',
      oneTime: m(250_000, 795), timeline: '2 to 3 weeks',
      includes: ['Up to 5 pages, mobile-first', 'Content editor (CMS)', 'Contact form and WhatsApp button', 'Basic on-page SEO', '30 days of support after launch'],
    },
    addOns: [
      { id: 'extra-page', name: 'Extra pages', detail: 'Each page beyond the first 5', oneTime: m(25_000, 75), perUnit: { unitLabel: 'page', max: 30 } },
      { id: 'custom-design', name: 'Custom branded design', detail: 'Designed from scratch around your brand', oneTime: m(100_000, 350) },
      { id: 'blog', name: 'Blog', detail: 'Articles, categories and author pages', oneTime: m(50_000, 150) },
      { id: 'booking', name: 'Online booking', detail: 'Appointments with calendar sync', oneTime: m(75_000, 250) },
      { id: 'payments', name: 'Online payments', detail: 'Paystack or Stripe checkout', oneTime: m(75_000, 250) },
      { id: 'crm', name: 'CRM and lead pipeline', detail: 'Every enquiry tracked to a sale', oneTime: m(150_000, 500) },
      { id: 'tech-seo', name: 'Technical SEO and tracking', detail: 'Schema, speed, analytics and conversion events', oneTime: m(100_000, 350) },
      { id: 'ecommerce', name: 'E-commerce store', detail: 'Products, cart, orders and stock', oneTime: m(300_000, 950) },
      { id: 'training', name: 'Staff training', detail: 'A recorded session for your team', oneTime: m(30_000, 100) },
      { id: 'care', name: 'Monthly maintenance plan', detail: 'Hosting checks, updates, backups and small edits', oneTime: m(0, 0), monthly: m(25_000, 49) },
    ],
    billedSeparately: 'Domain, hosting and paid plugins are billed at cost.',
  },
  {
    slug: 'ai-receptionist',
    name: 'AI receptionist',
    tagline: 'Answers calls and chats, books appointments, never sleeps.',
    base: {
      id: 'receptionist-base', name: 'AI receptionist base', detail: 'One agent, one channel',
      oneTime: m(150_000, 495), monthly: m(60_000, 199), timeline: '1 to 2 weeks',
      includes: ['Trained on your services, prices and FAQs', 'Voice or chat, one channel', 'Call and chat summaries by email', 'Monthly tuning'],
    },
    addOns: [
      { id: 'booking', name: 'Booking and calendar', detail: 'Books straight into your calendar', oneTime: m(75_000, 250) },
      { id: 'crm', name: 'CRM integration', detail: 'Every caller logged as a lead', oneTime: m(75_000, 250) },
      { id: 'qualify', name: 'Lead qualification', detail: 'Asks your questions, scores the lead', oneTime: m(50_000, 150) },
      { id: 'extra-agent', name: 'Extra agent', detail: 'Another line, branch or language', oneTime: m(150_000, 495), monthly: m(40_000, 100), perUnit: { unitLabel: 'agent', max: 5 } },
      { id: 'multilingual', name: 'Multilingual', detail: 'English plus Yoruba, Igbo, Hausa, French or others', oneTime: m(75_000, 250) },
      { id: 'follow-up', name: 'SMS and WhatsApp follow-up', detail: 'Confirmations and reminders after each call', oneTime: m(50_000, 150) },
      { id: 'reporting', name: 'Reporting dashboard', detail: 'Calls, bookings and missed-call trends', oneTime: m(0, 0), monthly: m(20_000, 50) },
    ],
    billedSeparately: 'Call minutes and phone numbers are billed at cost.',
  },
  {
    slug: 'automation',
    name: 'Workflow automation',
    tagline: 'The repetitive work, done by software that does not forget.',
    base: {
      id: 'automation-base', name: 'Automation base', detail: 'One workflow, up to 3 apps',
      oneTime: m(150_000, 500), timeline: '1 to 3 weeks',
      includes: ['Process mapping session', 'One workflow across up to 3 apps', 'Error alerts', 'Handover video and documentation'],
    },
    addOns: [
      { id: 'extra-workflow', name: 'Extra workflows', detail: 'Each additional workflow', oneTime: m(100_000, 350), perUnit: { unitLabel: 'workflow', max: 20 } },
      { id: 'extra-app', name: 'Extra integrations', detail: 'Each app beyond the first 3', oneTime: m(40_000, 125), perUnit: { unitLabel: 'app', max: 20 } },
      { id: 'ai-step', name: 'AI step', detail: 'Reads, sorts or drafts with AI inside the flow', oneTime: m(50_000, 150) },
      { id: 'crm', name: 'CRM setup', detail: 'Pipeline, stages and automations configured', oneTime: m(150_000, 500) },
      { id: 'care', name: 'Monitoring and fixes', detail: 'We watch the runs and fix breakages', oneTime: m(0, 0), monthly: m(35_000, 99) },
    ],
    billedSeparately: 'Automation platform and app subscriptions are billed at cost.',
  },
  {
    slug: 'ai-video',
    name: 'AI video',
    tagline: 'Ads, explainers and social clips without a film crew.',
    base: {
      id: 'video-base', name: 'AI video base', detail: 'One 30-second video',
      oneTime: m(65_000, 149), timeline: '3 to 5 days',
      includes: ['Script and storyboard', 'One 30-second video, one format', 'Voiceover and music', 'Two rounds of revisions'],
    },
    addOns: [
      { id: 'longer', name: 'Longer cut', detail: 'Up to 90 seconds', oneTime: m(35_000, 100) },
      { id: 'cinematic', name: 'Cinematic upgrade', detail: 'Higher-end generation and grading', oneTime: m(60_000, 200) },
      { id: 'presenter', name: 'AI presenter', detail: 'A consistent on-screen host', oneTime: m(40_000, 120) },
      { id: 'format', name: 'Extra formats', detail: 'Vertical, square or widescreen', oneTime: m(10_000, 30), perUnit: { unitLabel: 'format', max: 3 } },
      { id: 'cutdown', name: 'Cutdowns', detail: '6 to 15-second edits for ads', oneTime: m(25_000, 75), perUnit: { unitLabel: 'cutdown', max: 6 } },
      { id: 'revision', name: 'Extra revision round', detail: 'Beyond the two included', oneTime: m(15_000, 50), perUnit: { unitLabel: 'round', max: 5 } },
      { id: 'photos', name: 'Product photography', detail: '5 AI-styled product images', oneTime: m(30_000, 100) },
      { id: 'rush', name: 'Rush delivery', detail: 'Delivered in 48 hours', oneTime: m(25_000, 75) },
    ],
    billedSeparately: 'Stock footage or licensed music, if requested, is billed at cost.',
  },
];

export function getCatalogService(slug: string) {
  return catalog.find((s) => s.slug === slug);
}
