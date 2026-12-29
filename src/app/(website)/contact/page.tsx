import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { RevealWords } from '@/components/motion/RevealWords';
import { WHATSAPP_GREETING, whatsappDisplay, whatsappUrl } from '@/lib/contact-channels';
import { DEFAULT_OG_IMAGE } from '@/lib/site';

const description =
  'Tell Bold Ideas what your business needs. Send a message, email us or book a free call. We reply within one working day.';

export const metadata: Metadata = {
  title: 'Contact | Bold Ideas',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact Bold Ideas', description, url: 'https://getboldideas.com/contact', siteName: 'Bold Ideas', type: 'website', images: [DEFAULT_OG_IMAGE] },
};

const baseRoutes = [
  { href: 'mailto:admin@getboldideas.com', title: 'admin@getboldideas.com', text: 'Best for longer briefs or files.' },
  { href: '/book', title: 'Book a free call', text: 'A 30-minute video call at a time that suits you.' },
  { href: '/pricing', title: 'Build a package first', text: 'See an estimate before we talk.' },
];

const next = [
  'We read your message and reply within one working day.',
  'If we need more detail, we ask a few questions or suggest a short call.',
  'You get a clear recommendation and a quote, even when the best answer is a tool you already have.',
];

export default function ContactPage() {
  const whatsapp = whatsappUrl(WHATSAPP_GREETING);
  const routes = whatsapp
    ? [{ href: whatsapp, title: `WhatsApp ${whatsappDisplay()}`, text: 'Quickest for short questions. We reply in working hours.' }, ...baseRoutes]
    : baseRoutes;

  return (
    <>
      <section className="sheet-grid border-b-2 border-brand-navy">
        <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20">
          <h1 className="font-display max-w-[15ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.025em] text-brand-navy md:text-7xl">
            Tell us what your business needs
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink">
            A few lines about what you do and what is getting in the way is enough to start.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:order-2">
          <div className="border-2 border-brand-navy bg-white p-6 md:p-10">
            <h2 className="font-display mb-6 text-3xl font-extrabold text-brand-navy">Send us a message</h2>
            <ContactForm />
          </div>
        </div>

        <div className="space-y-12 lg:order-1">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-brand-navy"><RevealWords text="Other ways to reach us" /></h2>
            <ul className="mt-6 divide-y-2 divide-brand-navy border-2 border-brand-navy bg-white">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    {...(r.href.startsWith('https://wa.me') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-brand-gold/20"
                  >
                    <span>
                      <span className="block break-all font-bold text-brand-navy">{r.title}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{r.text}</span>
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-brand-navy transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-3xl font-extrabold text-brand-navy"><RevealWords text="What happens next" /></h2>
            <ol className="mt-6 space-y-5">
              {next.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="font-part inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-gold text-xs text-brand-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="pt-1.5 leading-relaxed text-ink">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
