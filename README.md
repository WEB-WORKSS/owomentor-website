# OwoMentor website

Static multi-page site plus an in-browser demo on fictional advisers and a fictional user. No framework, no dependencies: Node 18+ for the build.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4326 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address, form endpoint. Blank fields are left off the site, never invented. A founder added here appears on the home page, About, footer and structured data. |
| `src/pages/*.mjs` | One file per route. Published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | Layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | Sample user and advisory firms, the money-profile arithmetic, matching rules and the scam-signal phrase check. No AI in the demo. |
| `src/assets/js/demo.js` | The `/demo` app: money profile (`#/profile`), matches (`#/matches`), adviser and booking (`#/adviser/A1`), bookings and follow-up (`#/bookings`), scam-signal check (`#/check`). State is in `localStorage`. |
| `src/assets/css/` | `site.css` (design system) and `demo.css`. |
| `infra/contact-form/` | Optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | Source for `og-image.png` (1200×630). |

Routes: `/`, `/product/` (`#verified-advisers`, `#money-profile`, `#matching`, `#first-session`, `#scam-alerts`, `#booking`), `/how-it-works/`, `/solutions/` (`#professionals`, `#business-owners`, `#first-time-investors`, `#advisers`), `/technology/`, `/security/`, `/pricing/`, `/about/` (`#team`), `/demo/`, `/contact/` (`?plan=user|adviser|partner`), `/privacy/`, `/terms/`, and `404.html`.

## Deploying

**Vercel**: `vercel.json` sets the build command (`node build.mjs`) and output directory (`dist`). Import the repo; nothing else to configure. Add **both** `www.<domain>` and `<domain>` under Project → Settings → Domains and wait until both show a valid certificate. With Cloudflare DNS, keep the records **DNS only** (grey cloud).

**AWS Amplify Hosting**: build command `node build.mjs`, output directory `dist`, plus a 404 rewrite `/<*>` → `/404.html` (type 404).
