---
title: "Website Redesign Checklist for 2027"
slug: website-redesign-checklist-2027
excerpt: "A practical checklist for redesigning a business website in 2027: speed, mobile, accessibility, AI search, privacy, security and launch steps."
seo_title: "Website Redesign Checklist for 2027 (Free) | Bold Ideas"  # the page appends " | Bold Ideas" itself, so use the part before it as the post title if you want this
meta_description: "A free 2027 website redesign checklist: Core Web Vitals, mobile, WCAG 2.2, AI search, privacy, security and launch steps that protect your traffic."
tags: [Website Redesign, Web Performance, Accessibility, SEO, Small Business]
cover_image_idea: "Navy (#072a52) background. A phone-sized website wireframe on the right, a gold (#f9ba51) checklist on the left with five ticked boxes and one empty. No stock photos of people, no laptops on desks."
status: draft
review_notes:
  - "The blog has no separate SEO title, meta description or tags fields. The page title is built as '<title> | Bold Ideas' and the excerpt becomes the meta description, so the excerpt above is kept under 160 characters."
  - "Paste only the body (from the first paragraph down) into the editor. The editor does not support task-list checkboxes or tables, so items use a plain ☐ character instead."
  - "Prices quoted in the last section come from src/data/catalog.ts as of December 2026. Check them before publishing."
---

Most redesigns start with "the site looks old." That's a fair reason, but a new look on its own rarely brings in more enquiries. While the pages are being rebuilt anyway, you can also fix speed, mobile use, search visibility, privacy and how enquiries reach you, which costs less than fixing each one separately later.

A redesign can also cost you search traffic. If page addresses change and the old ones aren't redirected, Google drops the pages that were ranking.

Use the list below yourself, give it to whoever is building your site, or check a quote against it. Each item has a short note on why it matters, so you can skip what doesn't apply to you.

## 1. Before anyone opens a design tool

- ☐ **Write down your current numbers.** Enquiries per month, calls, WhatsApp messages, bookings, your top ten pages and where visitors come from. Without a baseline you can't tell whether the new site is doing better.
- ☐ **Export every live URL.** Pull them from your sitemap, Google Search Console and your analytics. Each old URL that changes needs a permanent (301) redirect to its closest new page. Google says these redirects [don't lose PageRank](https://developers.google.com/search/docs/crawling-indexing/301-redirects) and recommends keeping them for [at least 180 days](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).
- ☐ **Decide the one job of each page.** A service page should lead to a quote or a call. A blog post should lead to a related service. If a page has no job, merge it or remove it (and redirect it).
- ☐ **List the tools you already pay for.** Booking software, email marketing, CRM, payment gateway. The new site should connect to the ones that work for you.
- ☐ **Confirm you own the essentials.** The domain should be registered in your business's name, and you should have admin logins for the domain, hosting, website and analytics. A common way to lose control of a site is for the only login to belong to a developer who has moved on.

## 2. Speed and Core Web Vitals

Google measures three things from real visits, and a page passes when at least 75% of visits are in the "good" range ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)):

- ☐ **Largest Contentful Paint (LCP) under 2.5 seconds.** How long the main content takes to appear.
- ☐ **Interaction to Next Paint (INP) under 200 milliseconds.** How quickly the page responds when someone taps a button or opens a menu. INP replaced the older First Input Delay metric in March 2024, and it punishes pages that run a lot of JavaScript.
- ☐ **Cumulative Layout Shift (CLS) under 0.1.** Whether things jump around while the page loads, which is how people tap the wrong button.

Only about 48% of mobile sites passed all three in mid-2025 ([HTTP Archive Web Almanac 2025](https://almanac.httparchive.org/en/2025/performance)). In a study Deloitte ran for Google, a 0.1-second faster mobile site went with an 8.4% rise in retail conversions ([web.dev case study](https://web.dev/case-studies/milliseconds-make-millions)).

- ☐ **Test on a mid-range Android phone on mobile data,** not on the office Wi-Fi. That's closer to what your customers use.
- ☐ **Set a budget for third-party scripts.** Chat widgets, heatmaps, ad pixels and embedded social feeds are common causes of a poor INP score. Keep the ones you use and can measure; drop the rest.
- ☐ **Serve images in AVIF or WebP, at the size they're shown,** with width and height set so the layout doesn't shift. Don't lazy-load the main image at the top of the page.
- ☐ **Use one or two font families at most,** and load them from your own domain.

## 3. Design for phones first

In November 2026, about 75% of web traffic in Nigeria came from phones ([StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/nigeria)). In most markets the phone version is the main version of your site, so design it first and check the desktop layout after.

- ☐ **Put a call button and a WhatsApp button where a thumb can reach them,** for example in a slim bar at the bottom of the screen on service pages.
- ☐ **Make every tap target at least 24 by 24 pixels,** with space between them. This is a WCAG 2.2 AA requirement ([W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)), and it stops people hitting "Call" when they meant "Email."
- ☐ **Make phone numbers tappable** (`tel:` links) and email addresses open the mail app.
- ☐ **Set form fields to bring up the right keyboard:** number pad for phone numbers, email keyboard for email, and turn on autofill so returning visitors fill forms in seconds.
- ☐ **Read your key pages on a phone in sunlight.** Pale grey text on white fails there first.

## 4. Accessibility: build to WCAG 2.2 AA

In WebAIM's February 2026 scan of the top million home pages, 95.9% had detectable accessibility failures. The most common were low-contrast text (83.9% of pages), images without alt text (53.1%) and form fields without labels (51%) ([WebAIM Million 2026, via Priority Pixels](https://prioritypixels.co.uk/insights/web-accessibility-is-getting-worse-according-to-the-2026-webaim-million-report/)). All three are quick to fix while the pages are being rebuilt.

- ☐ **Check colour contrast** for body text, buttons and text on photos (4.5:1 for normal text).
- ☐ **Give every meaningful image a short description** (alt text) and every form field a visible label, not just placeholder text.
- ☐ **Use the whole site with only a keyboard.** You should always see where you are, and a sticky header or chat bubble must not hide the item in focus (WCAG 2.2, criterion 2.4.11).
- ☐ **Don't make people solve puzzles to log in or send a form** (criterion 3.3.8). Use invisible spam checks such as a hidden honeypot field or a non-interactive challenge instead.
- ☐ **If you sell to customers in the EU, check the European Accessibility Act.** It has applied since 28 June 2025 to many consumer services, including e-commerce, and the harmonised standard it relies on, EN 301 549, currently points to WCAG 2.1 AA ([Davis Wright Tremaine](https://www.dwt.com/insights/2025/07/european-accessibility-act-digital-products)). Very small service businesses are exempt, so ask your adviser where you stand. Building to WCAG 2.2 AA covers 2.1 as well.

## 5. Enquiries and sales

- ☐ **One main action per page,** repeated at the top, middle and bottom. WhatsApp and phone links sit beside it with less visual weight.
- ☐ **Show prices, or at least "from" prices.** A visitor who can see a starting price knows whether you fit their budget before they contact you.
- ☐ **Use only real proof.** Real project write-ups, reviews from your Google Business Profile, named testimonials you have permission to use, certifications you hold. If you don't have these yet, leave the section out rather than filling it with made-up quotes.
- ☐ **Keep forms short.** Ask only what you need to reply well. Say what happens next and how soon you'll respond.
- ☐ **Pre-fill WhatsApp messages.** A link such as `https://wa.me/234XXXXXXXXXX?text=Hi%2C%20I%27m%20asking%20about%20...` ([WhatsApp's format](https://faq.whatsapp.com/5913398998672934/)) tells you which page the person came from. Track the tap as an event, or those enquiries won't show in your analytics.
- ☐ **Route every enquiry somewhere it can't get lost:** your inbox and a CRM or shared sheet, with an automatic "we got your message" reply.
- ☐ **If you sell online, offer guest checkout and show the full price early.** The average online cart abandonment rate is about 70%, and 18% of shoppers in Baymard's survey left an order because they were made to create an account ([Baymard Institute](https://baymard.com/blog/current-state-of-checkout-ux)). Unexpected extra costs at checkout are the most common reason shoppers give for leaving.
- ☐ **Offer the payment methods your customers use.** For Naira, a gateway such as Paystack or Flutterwave covers cards, bank transfer and USSD. For international buyers, Stripe or similar. Show the currency before checkout, not at the last step.

## 6. Search and AI answers

In Pew Research's study of real browsing, Google users clicked a result link on 8% of visits when an AI summary appeared, against 15% when none did ([Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)).

Google's own guide for AI Overviews and AI Mode says the work is still ordinary SEO ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). A page has to be indexed and allowed to show a snippet. You don't need special files, and Google Search doesn't use llms.txt. Structured data isn't required for AI features, though Google still recommends it for rich results.

- ☐ **Give each service its own page,** with what it includes, who it's for, typical timelines, a starting price and answers to the questions customers bring to you.
- ☐ **Write about your own process, prices and customers' questions.** Google's guide asks for "non-commodity" content. Text that could sit unchanged on a competitor's site gives search engines and AI tools nothing to cite.
- ☐ **Add Organization or LocalBusiness structured data,** plus FAQ, Product or Article markup where it fits. Mark up only what visitors can see on the page; Google [advises against](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) marking up hidden information.
- ☐ **Keep your Google Business Profile current.** Google's [AI features guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says Business Profiles can help local businesses appear in AI responses.
- ☐ **Check that robots.txt and "noindex" tags aren't blocking pages you want found.** Staging sites often launch with noindex still switched on.
- ☐ **Verify the site in Google Search Console and Bing Webmaster Tools** on launch day and submit the new sitemap.
- ☐ **Treat llms.txt as optional.** It's a small text file some AI tools read. It won't hurt, and Google says it won't help in Google Search. Don't pay extra for it.

## 7. Privacy and consent

- ☐ **If you have Nigerian visitors, follow the NDPA.** The Nigeria Data Protection Act 2023 and the General Application and Implementation Directive (GAID), in force since 19 September 2025, expect a privacy notice and a cookie notice that lets visitors accept or decline non-essential cookies ([Templars](https://templars-law.com/app/uploads/2025/04/NDPC-Issues-the-Nigeria-Data-Protection-Act-General-Application-and-Implementation-Directive-2025.pdf), [Mondaq](https://www.mondaq.com/nigeria/privacy-protection/1627428/key-regulatory-updates-under-the-2025-general-application-and-implementation-directive-gaid-issued-by-the-nigeria-data-protection-commission-ndpc)). Silence or a pre-ticked box doesn't count as consent.
- ☐ **If you have visitors from the EU or UK and use Google Analytics or Google Ads,** set up Google consent mode v2 so their choices are passed to Google ([Google](https://support.google.com/analytics/answer/14275483)).
- ☐ **Don't load tracking scripts until someone agrees to them.** A banner that appears after the trackers have already loaded doesn't count.
- ☐ **Collect less.** Each extra form field is personal data you then have to store and protect.

This is a checklist, not legal advice. If you handle health, financial or children's data, talk to a lawyer.

## 8. Security

- ☐ **HTTPS everywhere, with HSTS switched on** so browsers never fall back to an insecure connection.
- ☐ **Set the standard security headers** from the [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html): Content-Security-Policy, X-Content-Type-Options, Referrer-Policy and a rule against your site being framed by others.
- ☐ **Turn on two-factor login or passkeys** for every admin account, and remove accounts for people who have left.
- ☐ **Remove plugins and themes you don't use,** and agree who installs updates and how often.
- ☐ **Back up daily and test a restore** at least once. Restore one to a test site so you know the process works.
- ☐ **Protect forms from spam** with rate limits and honeypot fields, so your inbox and CRM stay clean.

## 9. Launch day and the first 30 days

- ☐ **Build on a staging site** and run through every form, payment and booking flow end to end before going live.
- ☐ **Crawl the new site for broken links and test every redirect** from your URL list.
- ☐ **Remove "noindex" from the live site** and confirm Google can fetch your main pages in Search Console's URL Inspection tool.
- ☐ **Expect a short dip.** Google warns that a move combined with a redesign usually loses some traffic while it relearns the site ([Google Search Central](https://support.google.com/webmasters/answer/9370220)). Watch Search Console weekly for errors and pages that dropped out.
- ☐ **Compare against your baseline after 30 and 90 days:** enquiries, calls, WhatsApp taps, bookings and Core Web Vitals.

## Working with Bold Ideas on a redesign

Our website projects start from **₦350,000 or $795**. That covers a custom design built around your brand, up to eight mobile-first pages plus your privacy, terms and cookie pages, a content editor so your team can make changes, a contact form and WhatsApp button, basic on-page SEO and 30 days of support after launch. These add-ons cover more of the checklist, and you choose only the ones you need:

- **Technical SEO and tracking** (structured data, speed work, analytics and conversion events): from ₦100,000 or $350
- **Online booking or online payments:** from ₦75,000 or $250 each
- **Monthly maintenance plan** (updates, backups, checks and small edits): from ₦25,000 or $49 a month

Domain, hosting and paid plugins are billed at cost. A standard site takes two to three weeks. For a redesign, we can keep your current domain, hosting and tools where they work well.

If you'd like a second opinion first, we start by looking at how your business runs today. If a tool you already pay for solves the problem, we'll tell you.

[Build your estimate on our pricing page](/pricing), [book a call](/book), or [send us a message](/contact).

## Sources

- web.dev: [How the Core Web Vitals thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds)
- HTTP Archive: [Web Almanac 2025, Performance](https://almanac.httparchive.org/en/2025/performance)
- web.dev: [Milliseconds make millions (Deloitte study for Google)](https://web.dev/case-studies/milliseconds-make-millions)
- StatCounter: [Desktop vs mobile vs tablet market share in Nigeria](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/nigeria)
- W3C: [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Priority Pixels: [Summary of the WebAIM Million 2026 report](https://prioritypixels.co.uk/insights/web-accessibility-is-getting-worse-according-to-the-2026-webaim-million-report/)
- Davis Wright Tremaine: [The European Accessibility Act and digital products](https://www.dwt.com/insights/2025/07/european-accessibility-act-digital-products)
- Baymard Institute: [Current state of checkout UX](https://baymard.com/blog/current-state-of-checkout-ux)
- WhatsApp Help Center: [How to use click to chat](https://faq.whatsapp.com/5913398998672934/)
- Pew Research Center: [Google users are less likely to click on links when an AI summary appears](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)
- Google Search Central: [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Google Search Central: [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- Google Search Central: [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) and [How to move a site with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- Google Search Console Help: [Change of Address tool](https://support.google.com/webmasters/answer/9370220)
- Templars: [NDPC issues the GAID 2025](https://templars-law.com/app/uploads/2025/04/NDPC-Issues-the-Nigeria-Data-Protection-Act-General-Application-and-Implementation-Directive-2025.pdf)
- Mondaq: [Key regulatory updates under the GAID 2025](https://www.mondaq.com/nigeria/privacy-protection/1627428/key-regulatory-updates-under-the-2025-general-application-and-implementation-directive-gaid-issued-by-the-nigeria-data-protection-commission-ndpc)
- Google Analytics Help: [Verify and update consent settings](https://support.google.com/analytics/answer/14275483)
- OWASP: [HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
