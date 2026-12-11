import { RevealWords } from '@/components/motion/RevealWords';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function ServiceFaq({ title, faq }: { title: string; faq: { question: string; answer: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };

  return (
    <section className="sheet-grid border-y-2 border-brand-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl"><RevealWords text={title} /></h2>
        <Accordion type="single" collapsible className="border-t-2 border-brand-navy bg-paper">
          {faq.map((f) => (
            <AccordionItem key={f.question} value={f.question} className="border-b border-rule">
              <AccordionTrigger className="py-5 text-left text-lg font-bold text-brand-navy hover:no-underline">{f.question}</AccordionTrigger>
              <AccordionContent className="max-w-[65ch] pb-5 text-base leading-relaxed text-ink">{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
