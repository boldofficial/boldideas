import { RevealWords } from '@/components/motion/RevealWords';

const audiences = [
  {
    title: 'Small businesses',
    who: 'Clinics, salons, shops, real estate, logistics, schools and professional services.',
    builds: [
      'A website that turns visitors into enquiries, with WhatsApp and booking built in',
      'An AI receptionist that answers every call and chat, day and night',
      'Follow-ups and reminders that send themselves',
      'Short AI videos for ads and social media',
    ],
  },
  {
    title: 'Corporates and institutions',
    who: 'Companies, NGOs, schools and public bodies with teams, approvals and many systems.',
    builds: [
      'Automation that links your CRM, finance, HR and reporting tools',
      'Internal tools and portals that replace spreadsheets',
      'AI assistants for front desks, help lines and enquiries',
      'Explainer and campaign films produced with AI',
    ],
  },
];

/** Who the studio builds for, and what each kind of client usually orders. */
export function AudienceSection() {
  return (
    <section className="sheet-grid border-y-2 border-brand-navy">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-display max-w-[20ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-brand-navy md:text-5xl">
          <RevealWords text="For the shop on the corner and the head office" />
        </h2>
        <div className="mt-12 grid gap-px border-2 border-brand-navy bg-brand-navy md:grid-cols-2">
          {audiences.map((a) => (
            <div key={a.title} className="bg-paper p-6 md:p-10">
              <h3 className="font-display text-2xl font-bold text-brand-navy md:text-3xl">{a.title}</h3>
              <p className="mt-3 max-w-[48ch] text-ink-soft">{a.who}</p>
              <ul className="mt-6 border-t border-rule">
                {a.builds.map((b) => (
                  <li key={b} className="flex gap-3 border-b border-rule py-3 text-ink">
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-brand-gold" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
