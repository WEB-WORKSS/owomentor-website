# OwoMentor website: handoff

Built from *Financial Advisor Matching Platform: Concept Brief* (8 Dec 2026), under the name OwoMentor. These items need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing (`src/config.json`, then `node build.mjs`)

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `owomentor.site` | Not in the brief. A working value only. Use a domain you own that matches your AWS application email. |
| **Business email** | `hello@owomentor.site` | A working value. It must be a real mailbox on that domain. |
| **Founder(s)** | none | The brief names no founder, so none is shown and the Team section gives the email. Add a name and title, plus LinkedIn and photo if you have them, and they appear on the home page, About, footer and structured data. |
| **Legal entity and country** | none | Shown when provided. Without a country, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **Regulatory position (most important).** The brief itself asks whether a matching platform needs its own SEC registration under the Investments and Securities Act 2025. The site says plainly that this is unsettled and must be resolved with legal advice before launch, that OwoMentor gives no advice, and that it never holds money. Get that legal advice before launch, and before making any public claim beyond what the site says now.
- **How adviser registration is checked.** The site says registration is checked before an adviser can list, and that the method (by hand, or against an official SEC list) is still to be confirmed. Settle this before pilots.
- **Pricing.** The brief gives the model (free for users; adviser listing fee; per-client success fee; optional booking fee; labelled featured placement) but no naira prices, so the site says *prices are not set yet*.
- **AWS status.** The brief has no AWS plan, so the Technology page proposes one: CloudFront + WAF, API Gateway, Lambda, Cognito, DynamoDB, S3, Bedrock + Guardrails, Chime SDK, EventBridge Scheduler, SES, KMS, CloudWatch + CloudTrail. All 12 are marked *Proposed*, with nothing deployed. Make your Activate application match this list, or tell me what to change.
- **Commitments not in the brief:** consent before an adviser sees a money profile, a log of profile views, scam checks not stored unless saved, sponsored placement never changing the ranking. They are labelled as design commitments. Confirm you're happy to stand behind them.
- **Legal review.** Have a lawyer review Privacy and Terms, and the data protection position for personal financial data in Nigeria.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm both certificates are issued.

## 3. Content choices made for accuracy

- **Figures used**, each checked against the linked page on 11 Dec 2026:
  - **₦911bn** lost to Ponzi schemes and related fraud over 23 years, per an NDIC director at a 2022 workshop (Legit.ng, Dec 2022). The brief cited TechCabal, which blocks automated checks, so the site links to a source that could be verified.
  - **100% in 30 days**: what CBEX reportedly offered before collapsing in April 2025; the SEC said CBEX was never registered as a digital assets exchange (ThisDay, Apr 2025).
  - **SEC public notice (May 2026)**: only SEC-registered entities may promote investment services or give investment advice; verify registration; avoid guaranteed-return schemes.
  - **ISA 2025** repealed the 2007 Act and introduced mandatory licensing for people and platforms promoting securities (ThisDay appraisal, May 2025), used on the Trust & safety page.
- **Not used:** the brief's "about 600,000 CBEX victims" (not found in the sources checked; ThisDay says "thousands"), app user numbers, and all competitor names. The comparison table is against ways of finding advice (friends and social media, searching yourself, a bank relationship manager).
- **Feature stages:** all six features are *in development*; a mobile app is *roadmap*. Only the website and the demo exist today.
- **The demo** uses a fictional user, eight fictional firms with "DEMO-SEC-IA-" references, sample reviews and simple rules (no AI). It says so on screen, takes no payment, and makes no real bookings.

## 4. Cross-page consistency

Every page and the metadata read from `config.json`: OwoMentor · www.owomentor.site · hello@owomentor.site · founded 2026 · building initial product · first market Nigeria · AWS proposed only · prices not set · gives no advice and holds no money. The build fails on broken internal links, missing anchors, more than one `<h1>`, or placeholder text.
