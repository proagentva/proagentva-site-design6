# ProAgent VA — Design 6

A results-focused redesign of proagentva.com: navy and brand-blue gradients, orange calls to action, and a full page structure with clearly marked placeholders.

This is a **preview project**. It is separate from the live site (`pro-agent-va-site-coded`) and is not connected to the domain. Every page carries `noindex` until launch.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # client build + prerender of every route + sitemap
```

## Where things live

- `src/pages` — one file per page (`solutions/TierPage.jsx` is the template for all four tiers)
- `src/components/sections` — homepage sections, reused on inner pages
- `src/content` — tiers, tools list and FAQ (edit copy here)
- `src/lib/contact.js` — phones, email, address, Calendly link
- Placeholders use `<Ph>` / `<PhBlock>` from `src/components/site/Ph.jsx` and show as orange dashed boxes

## Environment variables (Vercel)

- `VITE_WEB3FORMS_KEY` — sends the audit and contact forms to hello@proagentva.com
- `VITE_GA4_ID`, `VITE_META_PIXEL_ID` — analytics (off until set)

## Before launch

Replace every placeholder, confirm the tools list (`confirmed: true` = named by Saif), remove `<meta name="robots" content="noindex">` from `index.html`, then point the domain.
