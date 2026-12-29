import Image from 'next/image';
import Link from 'next/link';
import { WHATSAPP_GREETING, whatsappDisplay, whatsappUrl } from '@/lib/contact-channels';
import { PRICE_CURRENCIES } from '@/lib/currency/config';

const columns = [
  {
    title: 'Services',
    links: [
      { href: '/services/websites', label: 'Business websites' },
      { href: '/services/ai-agents', label: 'AI receptionists' },
      { href: '/services/workflow-automation', label: 'Workflow automation' },
      { href: '/pricing?service=ai-video', label: 'AI video' },
      { href: '/contact?service=software', label: 'Software and SaaS' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/pricing', label: 'Build a package' },
      { href: '/projects', label: 'Work' },
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
    ],
  },
];

export default function Footer() {
  const whatsapp = whatsappUrl(WHATSAPP_GREETING);
  return (
    <footer className="bg-brand-navy text-paper">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 md:grid-cols-[1fr_auto] md:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-bold text-brand-gold">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-paper/80 hover:text-paper hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* The drawing's title block: who drew it and how to reach them. */}
        <div className="w-full border-2 border-paper/70 text-sm md:w-[380px]">
          <div className="border-b-2 border-paper/70 bg-paper p-4">
            <div className="relative h-12 w-40">
              <Image src="/boldideas_logo.png" alt="Bold Ideas" fill className="object-contain object-left" sizes="160px" />
            </div>
          </div>
          <dl className="grid grid-cols-[auto_1fr]">
            <dt className="border-b border-r border-paper/40 px-4 py-2.5 text-paper/70">Studio</dt>
            <dd className="border-b border-paper/40 px-4 py-2.5">Websites, AI and automation, made to fit</dd>
            <dt className="border-b border-r border-paper/40 px-4 py-2.5 text-paper/70">Email</dt>
            <dd className="border-b border-paper/40 px-4 py-2.5">
              <a href="mailto:admin@getboldideas.com" className="hover:underline">admin@getboldideas.com</a>
            </dd>
            {whatsapp && (
              <>
                <dt className="border-b border-r border-paper/40 px-4 py-2.5 text-paper/70">WhatsApp</dt>
                <dd className="border-b border-paper/40 px-4 py-2.5">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:underline">{whatsappDisplay()}</a>
                </dd>
              </>
            )}
            <dt className="border-r border-paper/40 px-4 py-2.5 text-paper/70">Prices</dt>
            <dd className="px-4 py-2.5">{PRICE_CURRENCIES}</dd>
          </dl>
        </div>
      </div>
      <div className="border-t border-paper/20">
        <p className="mx-auto max-w-[1320px] px-5 py-5 text-xs text-paper/60 md:px-8">© {new Date().getFullYear()} Bold Ideas. All rights reserved.</p>
      </div>
    </footer>
  );
}
