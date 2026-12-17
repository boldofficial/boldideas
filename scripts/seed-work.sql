-- Bold Ideas: case studies for the Work page (/projects).
-- Generated from scripts/seed-work.ts. Edit that file, not this one, then regenerate.
--
-- Run once against the production database, AFTER the code with the Work page
-- redesign is deployed (the screenshots in /public/work must exist first).
-- Safe to run more than once: each project is matched by its slug and updated.
--
--   psql "$DATABASE_URL" -f seed-work.sql
--   or paste the whole file into a psql session.

BEGIN;

INSERT INTO projects (title, slug, problem, solution, result, tags, image_url, is_published, created_at, updated_at)
VALUES
  ('Landmark Christian University', 'landmark-christian-university',
   'Landmark offers online, self-paced Christian degrees. It needed one system to take enquiries and applications, deliver courses and keep student records.',
   'A public website for prospective students, connected to a student information and learning system: online applications, self-paced courses, registrar workflows, faculty grading and finance dashboards, with each role seeing only what it should.',
   'Prospective students request information and apply online, and enrolled students, faculty and the registrar all work in the same system.',
   '["Website","Student information system","Online learning"]'::jsonb, '/work/landmark.webp', true, now() - interval '0 minutes', now() - interval '0 minutes'),
  ('Fruitful Vine Heritage Schools', 'fruitful-vine-heritage-schools',
   'A playschool, nursery and primary school in Badagry needed a website parents could trust, and one system to run admissions, fees, attendance and report cards.',
   'A school website with programmes, school life, a gallery and online admissions, plus a portal on the school''s own domain running Registra, our school management platform, with separate logins for staff, students and parents.',
   'Parents apply and log in on the school''s own website, and staff run admissions, fees and results from the same portal.',
   '["Website","School portal","Registra"]'::jsonb, '/work/fruitful-vine.webp', true, now() - interval '1 minutes', now() - interval '1 minutes'),
  ('Kingdom Pathway Church', 'kingdom-pathway-church',
   'The church website ran on ImpactFactors, a closed church-site builder. The church did not own its site and could only change what the platform allowed.',
   'A custom website the church owns, with an editor where staff publish sermons, events and ministry pages themselves. Visitors can plan a visit, watch live, send a prayer request and join the camp meeting waitlist.',
   'The church owns its website and updates it without a developer. Service times, the live stream and the next camp meeting are on the first screen.',
   '["Website","Content editor","Online forms"]'::jsonb, '/work/kpc.webp', true, now() - interval '2 minutes', now() - interval '2 minutes'),
  ('El-Elyon Supported Living Homes', 'el-elyon-supported-living-homes',
   'El-Elyon Supported Living Homes runs homes across several locations. Care logs, staff records, fire drills and safety checks must be kept up to date and shown to state inspectors, and resident information has to stay private.',
   'A care management system that runs in kiosk mode on one designated laptop at each location. Staff can sign in only on that laptop, never from a phone or another computer. It covers daily care and health logs, shifts and staff documents, fire evacuation drills, water temperature checks and a tasks hub, and safety records print in the layout of the inspection templates.',
   'Resident records can only be opened on approved laptops, staff log care and safety checks as they happen, and managers run every location from one system.',
   '["Custom software","Kiosk system","Compliance"]'::jsonb, NULL, true, now() - interval '3 minutes', now() - interval '3 minutes'),
  ('TOFAD Wellness Clinic', 'tofad-wellness-clinic',
   'A new nurse practitioner-owned clinic offering virtual primary care in Illinois needed patients to find it, trust it and book, without a waiting room or shopfront to rely on.',
   'A website built around booking a virtual visit, with pages for services, insurance and the provider. Search optimisation and a Google Business Profile so the clinic shows up in local searches, and a go-to-market plan for the launch.',
   'Patients in Illinois can find the clinic on Google, see which insurance it accepts and book a virtual visit online.',
   '["Website","SEO","Google Business Profile","Go-to-market"]'::jsonb, '/work/tofad.webp', true, now() - interval '4 minutes', now() - interval '4 minutes'),
  ('Legacy Beacon', 'legacy-beacon',
   'Legacy Beacon, led by Dr. Likita Aminu, helps families plan life insurance and financial protection. The site had to explain the options plainly and make a first conversation easy to book.',
   'A website that explains each type of cover in plain language, with a short guided experience that helps families see where to start, a family finance journal, short videos and consultation booking.',
   'Families can learn the basics, work out their next step and book a consultation on the same site.',
   '["Website","Guided quiz","Content"]'::jsonb, '/work/legacy-beacon.webp', true, now() - interval '5 minutes', now() - interval '5 minutes')
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  problem = EXCLUDED.problem,
  solution = EXCLUDED.solution,
  result = EXCLUDED.result,
  tags = EXCLUDED.tags,
  image_url = EXCLUDED.image_url,
  is_published = true,
  created_at = EXCLUDED.created_at,
  updated_at = now();

COMMIT;

-- Check: should list the 6 case studies, newest first.
SELECT title, image_url FROM projects WHERE is_published ORDER BY created_at DESC;
