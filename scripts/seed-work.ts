/**
 * Adds or updates the case studies shown on /projects (the Work page).
 * Safe to run more than once: each project is matched by its slug.
 *
 * Run with: npx tsx scripts/seed-work.ts
 * It uses DATABASE_URL from .env, so point that at the database you want to fill.
 *
 * Outcomes are written as plain, checkable statements. Do not add figures
 * here unless the client has confirmed them.
 */

import 'dotenv/config';
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import { projects } from '../src/lib/db/schema';

type Case = {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
  imageUrl: string | null;
};

// Listed in the order they should appear on the page (newest first).
const cases: Case[] = [
  {
    slug: 'landmark-christian-university',
    title: 'Landmark Christian University',
    problem:
      'Landmark offers online, self-paced Christian degrees. It needed one system to take enquiries and applications, deliver courses and keep student records.',
    solution:
      'A public website for prospective students, connected to a student information and learning system: online applications, self-paced courses, registrar workflows, faculty grading and finance dashboards, with each role seeing only what it should.',
    result:
      'Prospective students request information and apply online, and enrolled students, faculty and the registrar all work in the same system.',
    tags: ['Website', 'Student information system', 'Online learning'],
    imageUrl: '/work/landmark.webp',
  },
  {
    slug: 'fruitful-vine-heritage-schools',
    title: 'Fruitful Vine Heritage Schools',
    problem:
      'A playschool, nursery and primary school in Badagry needed a website parents could trust, and one system to run admissions, fees, attendance and report cards.',
    solution:
      'A school website with programmes, school life, a gallery and online admissions, plus a portal on the school\'s own domain running Registra, our school management platform, with separate logins for staff, students and parents.',
    result:
      'Parents apply and log in on the school\'s own website, and staff run admissions, fees and results from the same portal.',
    tags: ['Website', 'School portal', 'Registra'],
    imageUrl: '/work/fruitful-vine.webp',
  },
  {
    slug: 'kingdom-pathway-church',
    title: 'Kingdom Pathway Church',
    problem:
      'The church website ran on ImpactFactors, a closed church-site builder. The church did not own its site and could only change what the platform allowed.',
    solution:
      'A custom website the church owns, with an editor where staff publish sermons, events and ministry pages themselves. Visitors can plan a visit, watch live, send a prayer request and join the camp meeting waitlist.',
    result:
      'The church owns its website and updates it without a developer. Service times, the live stream and the next camp meeting are on the first screen.',
    tags: ['Website', 'Content editor', 'Online forms'],
    imageUrl: '/work/kpc.webp',
  },
  {
    slug: 'el-elyon-supported-living-homes',
    title: 'El-Elyon Supported Living Homes',
    problem:
      'El-Elyon Supported Living Homes runs homes across several locations. Care logs, staff records, fire drills and safety checks must be kept up to date and shown to state inspectors, and resident information has to stay private.',
    solution:
      'A care management system that runs in kiosk mode on one designated laptop at each location. Staff can sign in only on that laptop, never from a phone or another computer. It covers daily care and health logs, shifts and staff documents, fire evacuation drills, water temperature checks and a tasks hub, and safety records print in the layout of the inspection templates.',
    result:
      'Resident records can only be opened on approved laptops, staff log care and safety checks as they happen, and managers run every location from one system.',
    tags: ['Custom software', 'Kiosk system', 'Compliance'],
    imageUrl: null,
  },
  {
    slug: 'tofad-wellness-clinic',
    title: 'TOFAD Wellness Clinic',
    problem:
      'A new nurse practitioner-owned clinic offering virtual primary care in Illinois needed patients to find it, trust it and book, without a waiting room or shopfront to rely on.',
    solution:
      'A website built around booking a virtual visit, with pages for services, insurance and the provider. Search optimisation and a Google Business Profile so the clinic shows up in local searches, and a go-to-market plan for the launch.',
    result:
      'Patients in Illinois can find the clinic on Google, see which insurance it accepts and book a virtual visit online.',
    tags: ['Website', 'SEO', 'Google Business Profile', 'Go-to-market'],
    imageUrl: '/work/tofad.webp',
  },
  {
    slug: 'legacy-beacon',
    title: 'Legacy Beacon',
    problem:
      'Legacy Beacon, led by Dr. Likita Aminu, helps families plan life insurance and financial protection. The site had to explain the options plainly and make a first conversation easy to book.',
    solution:
      'A website that explains each type of cover in plain language, with a short guided experience that helps families see where to start, a family finance journal, short videos and consultation booking.',
    result: 'Families can learn the basics, work out their next step and book a consultation on the same site.',
    tags: ['Website', 'Guided quiz', 'Content'],
    imageUrl: '/work/legacy-beacon.webp',
  },
];

async function main() {
  const sql = postgres(process.env.DATABASE_URL!, {
    prepare: false,
    ssl: process.env.DATABASE_SSL === 'true' ? 'require' : false,
    connect_timeout: 20,
  });
  const db = drizzle(sql);
  const now = Date.now();

  for (const [i, c] of cases.entries()) {
    // The page sorts newest first, so step each date back to keep this order.
    const createdAt = new Date(now - i * 60_000);
    await db
      .insert(projects)
      .values({ ...c, isPublished: true, createdAt, updatedAt: createdAt })
      .onConflictDoUpdate({
        target: projects.slug,
        set: { ...c, isPublished: true, createdAt, updatedAt: new Date() },
      });
    console.log(`saved ${c.title}`);
  }
  await sql.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
