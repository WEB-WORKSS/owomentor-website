import { icon, esc, badge, ctaBand, adviserProfileCard, profileCard, matchCard, bookingCard, scamCard, followupCard } from '../lib.mjs';

const F = (id, n, title, stage, what, benefit, where, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 06</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('compass')} <b>In the journey:</b> ${where}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: verified advisers, money profile and matching',
  crumb: 'Product',
  description: `The ${c.name} platform in detail: verified adviser profiles, a one-page money profile, matching, fixed-price first sessions, scam-signal alerts, and booking with follow-up. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Everything between “I need advice” <em>and a plan.</em></h1>
    <p class="lede">${c.name} has six parts. All six are in development, and the visuals on this page come from the in-browser demo, on fictional sample data.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Explore the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('verified-advisers', 1, 'Verified adviser profiles', 'dev',
      `<p>Every adviser on ${esc(c.name)} has a profile with their SEC registration, specialties, how they charge, their first-session price, any minimum they need to manage your money, the languages they speak, and reviews from clients who booked through the platform.</p><p>Advisers can't list until their registration has been checked. How that check is done (by hand against SEC records, or through an official list if one becomes available) is being worked out with the regulator in mind.</p>`,
      'you can see who an adviser is and what they charge before you spend any money or share anything.',
      'the first thing you see in every match, and the page you book from.',
      adviserProfileCard('A3'))}
    ${F('money-profile', 2, 'AI money profile', 'dev',
      `<p>You fill in a short form once: take-home pay, monthly spending, savings, goals, time horizon, how you feel about risk, and your preferred language and city. ${esc(c.name)} turns it into a one-page money profile in plain words: how much is left each month, how many months your savings would cover, and what you're aiming for.</p><p>The profile describes your numbers. It doesn't tell you what to invest in; that's the adviser's job.</p>`,
      'the adviser starts the first call already knowing your situation, so the session goes on planning, not paperwork.',
      'built right after sign-up, used for matching, and shared with an adviser only if you agree.',
      profileCard())}
    ${F('matching', 3, 'Smart matching', 'dev',
      `<p>${esc(c.name)} ranks advisers by how well they fit your goals, your budget for a first session, your savings against their minimum, your city (or whether you're happy to meet online), and the language you'd like to use.</p><p>Every match shows the reasons it fits and anything that doesn't. Sponsored advisers are labelled and never moved up the list for paying.</p>`,
      'instead of a directory to scroll through, you get a short list you can understand.',
      'straight after the money profile.',
      matchCard(0))}
    ${F('first-session', 4, 'Fixed-price first session', 'dev',
      `<p>Each adviser sets a fixed price for a one-off first consultation, shown before you book. There's no minimum to invest just to have that first conversation.</p><p>After it, you decide whether to keep working with them. If you do, their ongoing fees are agreed directly between you and the adviser.</p>`,
      'getting advice no longer means committing large sums or guessing at fees.',
      'the step between choosing an adviser and meeting them.',
      bookingCard())}
    ${F('scam-alerts', 5, 'Scam-signal alerts', 'dev',
      `<p>Paste a message, a WhatsApp broadcast or an investment offer, and ${esc(c.name)} points out the warning signs: guaranteed or impossibly high returns, “double your money” claims, pressure to pay quickly, requests for secrecy, and firms it can't find among registered entities.</p><p>The same checks run on messages from advisers on the platform. A warning is a prompt to stop and check, not a legal finding.</p>`,
      'the offers most likely to cost you your savings get a second look before you pay.',
      'available any time, including before you have booked anything.',
      scamCard(1))}
    ${F('booking', 6, 'Booking & follow-up', 'dev',
      `<p>Pick a time from the adviser's calendar, meet on a video call, and keep a shared plan with the adviser's notes afterwards. ${esc(c.name)} sends check-ins so the plan doesn't stop after one call.</p><p>Any money you invest goes to licensed institutions directly. ${esc(c.name)} never holds it.</p>`,
      'one conversation becomes a plan you actually follow.',
      'everything after the first session.',
      followupCard())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Verified adviser profiles</th><td>${badge('dev')}</td><td>Demo, with fictional firms and sample registration references</td></tr>
          <tr><th scope="row">Money profile</th><td>${badge('dev')}</td><td>Demo, using simple arithmetic rather than AI</td></tr>
          <tr><th scope="row">Matching</th><td>${badge('dev')}</td><td>Demo, using simple scoring rules</td></tr>
          <tr><th scope="row">Fixed-price first session</th><td>${badge('dev')}</td><td>Demo booking flow; no payment is taken</td></tr>
          <tr><th scope="row">Scam-signal alerts</th><td>${badge('dev')}</td><td>Demo, using a phrase list rather than AI</td></tr>
          <tr><th scope="row">Booking, video calls &amp; follow-up</th><td>${badge('dev')}</td><td>Demo booking list and sample follow-up plan; no video calls</td></tr>
          <tr><th scope="row">Mobile app</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
