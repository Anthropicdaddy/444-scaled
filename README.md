# 444.Scaled

Marketing campaigns paired with lead-tracking workflows and white-label agency production.

**Goal:** 1M KES (~$8,000 ARR) by 2027.

## Services

- Growth strategy
- Campaigns (paid, organic, lifecycle)
- Creative production (branding, design, video)
- Revenue operations (CRM, lead routing, WhatsApp workflows, conversion reporting)
- Landing pages
- White-label production pods for agencies

## Routes

1. **For businesses** — Growth + Revenue Operations
2. **For agencies** — Production partnerships (paid pilot first)
3. **For brands** — Creative & branding

## Stack

Static site — plain HTML/CSS/JS, no build step.

- `index.html` — single-page site
- `style.css` — design system + responsive layout
- `script.js` — nav, scroll reveal, lead capture (localStorage)

## Local development

```bash
npx serve -l 4444 .
```

Then open http://localhost:4444

## Contact form

Submissions are stored in `localStorage` under `444scaled_leads` until a real backend is wired up.
