import { RevealWords } from '@/components/motion/RevealWords';
import { SHOW_NAIRA_PRICES } from '@/lib/currency/config';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faq = [
  {
    q: 'Are these the final prices?',
    a: 'They are starting prices for a clearly defined scope. When you send an estimate, we check the details with you and reply with a confirmed quote. You only pay once you have agreed to it.',
  },
  {
    q: 'Why are Naira and dollar prices different?',
    nairaOnly: true,
    a: 'Each price is set for its own market, not converted at the day’s exchange rate. Clients in Nigeria pay in Naira; clients elsewhere pay in US dollars.',
  },
  {
    q: 'What is not included?',
    a: 'Domains, hosting, call minutes, app subscriptions and other usage-based costs. We list them on your quote and bill them at cost.',
  },
  {
    q: 'Can I start small and add parts later?',
    a: 'Yes. Most add-ons can be added after launch, priced from this same list, so you can start with the base and grow it.',
  },
  {
    q: 'What if I need something that is not on the list?',
    a: 'Tell us in the message box when you send your estimate, or book a call. We will price it the same way: as a part with its own clear cost.',
  },
];

export function PricingFaq() {
  return (
    <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl"><RevealWords text="Questions about pricing" /></h2>
      <Accordion type="single" collapsible className="border-t-2 border-brand-navy">
        {faq.filter((f) => SHOW_NAIRA_PRICES || !f.nairaOnly).map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-b border-rule">
            <AccordionTrigger className="py-5 text-left text-lg font-bold text-brand-navy hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="max-w-[65ch] pb-5 text-base leading-relaxed text-ink">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
