import { SHOW_NAIRA_PRICES } from '@/lib/currency/config';
export const process = [
  {
    title: 'Map the business reality',
    text: 'We review your current website, lead sources, customer questions and where follow-up slows down, so we know what needs to change.',
  },
  {
    title: 'Design the customer path',
    text: 'We shape the pages, offers, AI agent behaviour and CRM flow around how your buyers decide and take the next step.',
  },
  {
    title: 'Build the system',
    text: 'We build the website, configure the agent, connect your forms and tools, and prepare everything for a smooth launch with your team.',
  },
  {
    title: 'Improve after launch',
    text: 'We look at real enquiries, adjust messaging, refine automations and keep the system in step with how your business grows.',
  },
];

export const faq = [
  {
    question: 'What does Bold Ideas do?',
    answer:
      'We build business websites, AI receptionists, workflow automation, software and AI video. Each engagement starts from how your business works, then adds only the parts that solve a real problem.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Small businesses such as clinics, salons, shops, real estate and professional services, and larger organisations such as companies, schools and NGOs that need automation, internal tools or AI on their front desk.',
  },
  {
    question: 'Do you work with clients outside Nigeria?',
    answer:
      SHOW_NAIRA_PRICES
        ? 'Yes. We work remotely with clients in Nigeria and abroad. Clients in Nigeria are quoted in Naira; everyone else is quoted in US dollars.'
        : 'Yes. We work remotely with clients in Nigeria and abroad. Prices on this site are listed in US dollars.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A website is usually ready in 2 to 3 weeks, an AI receptionist in 1 to 2 weeks and an automation in 1 to 3 weeks. Software is scoped per project. Your quote states the timeline.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every website includes 30 days of support. After that, monthly maintenance plans cover updates, monitoring and small changes, so the system keeps working as your business changes.',
  },
];
