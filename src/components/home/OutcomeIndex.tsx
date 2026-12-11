import { OutcomeCards, type Outcome } from './OutcomeCards';
import { RevealWords } from '@/components/motion/RevealWords';

const outcomes: Outcome[] = [
  {
    outcome: 'Get found and win more enquiries',
    text: 'A fast website that explains what you do and turns visitors into calls, bookings and WhatsApp messages.',
    service: 'Websites',
    href: '/services/websites',
  },
  {
    outcome: 'Never miss a call or message',
    text: 'An AI receptionist that answers, books and follows up day and night, then hands the warm leads to your team.',
    service: 'AI receptionist',
    href: '/services/ai-agents',
  },
  {
    outcome: 'Stop doing the same task twice',
    text: 'Invoices, reminders, reports and data entry that run themselves across the tools you already use.',
    service: 'Automation',
    href: '/services/workflow-automation',
  },
  {
    outcome: 'Video without a film crew',
    text: 'Ads, explainers and product videos made with AI, cut for every platform you post on.',
    service: 'AI video',
    href: '/pricing?service=ai-video',
  },
  {
    outcome: 'Software for the work nothing else fits',
    text: 'Portals, internal tools and web apps built around a process that off-the-shelf products get wrong.',
    service: 'Custom software',
    href: '/contact?service=software',
  },
];

/** What we do, said as what changes for the client, as a deck of stacking cards. */
export function OutcomeIndex() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
      <div className="grid gap-6 md:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] md:items-end">
        <h2 className="font-display max-w-[18ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy text-balance md:text-5xl">
          <RevealWords text="What changes when we work together" />
        </h2>
        <p className="max-w-[52ch] text-base leading-relaxed text-ink-soft md:justify-self-end">
          Most clients start with one of these, then add the next piece when the business is ready for it.
        </p>
      </div>

      <OutcomeCards items={outcomes} />
    </section>
  );
}
