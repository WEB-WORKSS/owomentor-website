import { icon, esc, badge, ctaBand } from '../lib.mjs';

const SERVICES = [
  ['Amazon CloudFront + AWS WAF', 'Serves the web app and filters abusive traffic before it reaches the API.'],
  ['Amazon API Gateway', 'One HTTPS entry point for the web app, with per-user rate limits.'],
  ['AWS Lambda', 'Runs the profile, matching, scam-signal and booking logic as small functions.'],
  ['Amazon Cognito', 'Sign-in for users and advisers, with separate groups and permissions for each.'],
  ['Amazon DynamoDB', 'Stores profiles, adviser listings, bookings and an append-only log of who viewed a money profile.'],
  ['Amazon S3', 'Stores advisers\' registration documents and shared plans, encrypted and private.'],
  ['Amazon Bedrock + Guardrails', 'Drafts the plain-language money profile and match explanations, and helps spot scam wording. Guardrails block product recommendations and advice.'],
  ['Amazon Chime SDK', 'Video calls for consultations, inside the app.'],
  ['Amazon EventBridge Scheduler', 'Sends booking reminders and follow-up check-ins at the agreed times.'],
  ['Amazon SES', 'Booking confirmations and check-in emails.'],
  ['AWS KMS', 'Manages the keys that encrypt personal and financial data.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring, alerts, and a record of administrative actions.']
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: serverless APIs on Lambda, Cognito sign-in, DynamoDB and S3 storage, Amazon Bedrock with Guardrails for plain-language summaries, and Chime SDK video calls. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture, <em>built around consent.</em></h1>
    <p class="lede">${c.name} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a request would flow.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 420" role="img" aria-labelledby="arch-t arch-d" font-family="Plus Jakarta Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Users and advisers sign in through Amazon Cognito and reach the app through CloudFront with AWS WAF and API Gateway. Lambda functions handle profiles, matching, scam signals and bookings, store data in DynamoDB and S3 encrypted with KMS, call Amazon Bedrock with Guardrails for plain-language summaries, start Chime SDK video calls, and schedule check-ins through EventBridge Scheduler and SES.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#69667e"/></marker></defs>
        <g fill="#fff" stroke="#d2c2aa" stroke-width="1.5">
          <rect x="20" y="70" width="150" height="70" rx="14"/><rect x="20" y="250" width="150" height="70" rx="14"/>
          <rect x="220" y="160" width="170" height="70" rx="14"/>
          <rect x="430" y="160" width="160" height="70" rx="14"/>
          <rect x="640" y="30" width="320" height="62" rx="14"/><rect x="640" y="112" width="320" height="62" rx="14"/><rect x="640" y="194" width="320" height="62" rx="14"/><rect x="640" y="276" width="320" height="62" rx="14"/>
          <rect x="220" y="300" width="370" height="62" rx="14"/>
        </g>
        <g font-size="14" font-weight="700" fill="#1c1a2e">
          <text x="95" y="102" text-anchor="middle">People</text><text x="95" y="282" text-anchor="middle">Advisers</text>
          <text x="305" y="192" text-anchor="middle">CloudFront + WAF</text>
          <text x="510" y="192" text-anchor="middle">API Gateway</text>
          <text x="800" y="58" text-anchor="middle">Lambda · profile &amp; matching</text>
          <text x="800" y="140" text-anchor="middle">Bedrock + Guardrails</text>
          <text x="800" y="222" text-anchor="middle">DynamoDB · S3 · KMS</text>
          <text x="800" y="304" text-anchor="middle">Chime SDK · Scheduler · SES</text>
          <text x="405" y="330" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#69667e">
          <text x="95" y="122" text-anchor="middle">web app</text><text x="95" y="302" text-anchor="middle">web app</text>
          <text x="305" y="212" text-anchor="middle">edge, filtering</text><text x="510" y="212" text-anchor="middle">HTTPS API</text>
          <text x="800" y="78" text-anchor="middle">scam signals, bookings</text><text x="800" y="160" text-anchor="middle">summaries only, no advice</text>
          <text x="800" y="242" text-anchor="middle">encrypted data, consent log</text><text x="800" y="324" text-anchor="middle">calls, reminders, check-ins</text>
          <text x="405" y="350" text-anchor="middle">sign-in, monitoring, audit</text>
        </g>
        <g stroke="#69667e" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M170 105 C200 105 200 180 218 190"/><path d="M170 285 C200 285 200 210 218 200"/>
          <path d="M390 195 H428"/>
          <path d="M590 185 C615 185 615 61 638 61"/><path d="M590 190 C620 190 620 143 638 143"/><path d="M590 200 C620 200 620 225 638 225"/><path d="M590 210 C615 210 615 307 638 307"/>
        </g>
        <g fill="#27318a" font-size="11" font-weight="700"><text x="20" y="400">All services: Proposed · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Consent in the data model</h3><p>A money profile is readable by an adviser only while a booking with consent exists, and every view is logged.</p></div>
      <div class="card reveal"><div class="ico">${icon('shield')}</div><h3>AI on a short leash</h3><p>Bedrock is used to summarise and explain. Guardrails and prompt rules block product recommendations, and the numbers always come from what the user typed.</p></div>
      <div class="card reveal"><div class="ico">${icon('wallet')}</div><h3>No money in the system</h3><p>There's no wallet and no investment account. Session fees would go through a licensed payment provider.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for early users, registered advisers and technical partners in Nigeria.')}
`
});
