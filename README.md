# Pro Agent VA — website (Design 6)

Managed operations, growth and technology for U.S. real estate businesses. Charcoal and orange.

This is a **preview project**. It is separate from the live site (`pro-agent-va-site-coded`) and is not connected to the domain. Every page carries `noindex` until launch.

Earlier versions: branch `before-managed-services` (tiers, pricing, money-back guarantee page, homepage calculator in the hero) and branch `navy-version`.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # client build + prerender of every route + sitemap
```

## Where things live

- `src/routes.js` — every page; also drives the prerender and sitemap
- `src/content/services.js` — Operations, Growth and Technology (cards, menus, footer and service pages)
- `src/content/proof.js` — confirmed stats, reviews, case studies, team. Leave a case study field out and the page skips it
- `src/content/guides.js`, `faq.js`, `tools.js` — resources, questions, tools and our own apps
- `src/components/sections` — homepage sections, reused on inner pages
- `src/components/sections/SampleCall.jsx` — hidden until `CALL.src` points to a recording in `public/`
- `src/lib/contact.js` — phones, email, address, Calendly link and the main call-to-action wording

## Environment variables (Vercel)

- `VITE_WEB3FORMS_KEY` — optional; the public form key is already built in
- `VITE_GA4_ID`, `VITE_META_PIXEL_ID` — analytics (off until set)

## Content rules

No placeholders on public pages. Only publish figures, quotes and case studies that have been confirmed. Video quotes in `proof.js` come from what clients say on camera.

## Before launch

Test one real form submission, remove `<meta name="robots" content="noindex">` from `index.html`, then point the domain.
