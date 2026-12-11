/** Products Bold Ideas builds and runs itself. Shown on the Work page. */
export interface OwnProduct {
  name: string;
  url: string;
  domain: string;
  image: string;
  summary: string;
  detail: string;
}

export const ownProducts: OwnProduct[] = [
  {
    name: 'Registra',
    url: 'https://myregistra.net',
    domain: 'myregistra.net',
    image: '/work/registra.webp',
    summary: 'School management for Nigerian schools.',
    detail:
      'Admissions, fees, attendance, report cards and AI-written remarks, with separate portals for administrators, teachers, students and parents. Schools start free and pay once per school year.',
  },
  {
    name: 'Badagry Market',
    url: 'https://badagrymarket.ng',
    domain: 'badagrymarket.ng',
    image: '/work/badagry-market.webp',
    summary: 'A marketplace and business directory for the Badagry division.',
    detail:
      'People buy and sell, find local businesses and services, and post requests that nearby sellers answer with offers.',
  },
];
