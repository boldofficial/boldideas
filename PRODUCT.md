# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Small business owners** (shops, clinics, real estate, salons, home and professional services) who need a credible website, more enquiries and fewer missed calls, without hiring an in-house team.
- **Corporates and institutions** (companies, schools, NGOs, agencies) buying workflow automation, internal tools, AI receptionists and AI capability for their teams.

Both buy in Nigeria (priced in Naira) or internationally (priced in US dollars).

## Product Purpose

Bold Ideas is a technology and AI studio. It builds business websites, web applications and internal tools, AI workflow automation, AI receptionists, and AI-produced video and content. The public site exists to explain these services, show transparent starting prices in both currencies, and turn visitors into quote requests and booked calls. Success means qualified enquiries arriving in the CRM with a clear scope attached.

## Positioning

Tailored solutions that actually work, not a blanket generic package. Every engagement starts from the client's real workflow, then adds only what that business needs. Senior-quality work at a fair price.

Bold Ideas presents itself as the website and AI partner for the business, not a one-off vendor. Engagements can start with an audit of how the business runs; the advice aims at the most effective, efficient answer for the client's growth, even when that is a free tool, one they already pay for, or something Bold Ideas does not sell. Most clients stay on maintenance plans after launch, and the relationship is meant to be long term.

The pricing model expresses this: one base package per service, plus clearly priced add-ons the client picks (extra pages, CRM, technical SEO, booking, payments and so on).

## Operating Context

- Visitors compare starting prices, build a package from a base plus add-ons, see a live estimate in NGN or USD, and send it as a quote request. Bold Ideas confirms scope and invoices.
- Requests land in the admin CRM (leads, bookings, invoices, client portal are part of this same app).
- Naira payments are not yet online (Paystack not set up); USD fixed packages can use Stripe checkout.

## Capabilities and Constraints

- Next.js 16 app router, Tailwind 4, shadcn/ui components, Drizzle/PostgreSQL. Deployed to a VPS through Coolify.
- Team convention: components under 150 lines, server actions over API routes, brand colour tokens instead of hardcoded hex.
- Prices are starting prices; hosting, domains, usage (call minutes, API, generation credits) and third-party subscriptions are billed separately.
- The site does not state where the team is based.
- Undecided: final add-on prices (current figures are derived from the 2026 service catalogue and will be adjusted); Paystack integration for Naira payments.

## Brand Commitments

- Name: Bold Ideas (also "Bold Ideas / Innovations" in the catalogue). Logo at `public/boldideas_logo.png`.
- Existing brand colours to keep: navy `#072a52`, gold `#f9ba51` (from the team's rebrand notes in `docs/archive/rebrand.md`: change layout and feel, keep the colour scheme).

## Evidence on Hand

- Service catalogue (9 pages, NGN/USD prices) supplied by the owner.
- Case studies are managed in the admin and shown on `/projects` when present.
- No verified testimonials, client logos, metrics or awards. Do not fabricate any. The previous About page testimonials were placeholders and are removed.

## Product Principles

1. Tailored over templated: show how a solution is shaped around the client, never a one-size bundle.
2. Price transparency: show real starting prices and what each add-on costs, in the visitor's currency.
3. Proof before claims: say only what can be shown; no invented results.
4. Serve two markets equally: Nigerian and international visitors each get prices, payment paths and contact options that fit them.
