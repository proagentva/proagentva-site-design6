# ProAgent VA — Design 6

A results-focused redesign of proagentva.com in charcoal and orange. The earlier navy version is commit `a9de41a`.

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
- `src/content` — tiers, tools, FAQ, and `proof.js` for stats, reviews, case studies and team (edit copy here)
- `src/components/sections/SampleCall.jsx` — set `CALL.src` once the recording is in `public/`
- `src/lib/contact.js` — phones, email, address, Calendly link
- Placeholders use `<Ph>` / `<PhBlock>` from `src/components/site/Ph.jsx` and show as orange dashed boxes

## Environment variables (Vercel)

- `VITE_WEB3FORMS_KEY` — optional; the public form key is already built in
- `VITE_GA4_ID`, `VITE_META_PIXEL_ID` — analytics (off until set)

## Before launch

Replace every placeholder, decide the guarantee terms (the live Terms say fees are non-refundable unless the service agreement says otherwise), remove `<meta name="robots" content="noindex">` from `index.html`, then point the domain.
