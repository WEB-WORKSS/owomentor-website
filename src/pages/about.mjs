import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage fintech startup building a platform that matches everyday Nigerians with SEC-registered investment advisers.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Good advice shouldn't be <em>only for the wealthy.</em></h1>
    <p class="lede">${c.name} connects everyday Nigerians with registered investment advisers, so that the first conversation about money is with someone qualified and accountable, not a stranger in a group chat.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigerians have lost an estimated ₦911 billion to Ponzi schemes and related fraud over 23 years, according to an NDIC director speaking in 2022 (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">Legit.ng</a>). In 2025, the CBEX platform reportedly promised a 100% return in 30 days before it collapsed (<a class="text-link" href="${STATS[1].url}" rel="noopener" target="_blank">ThisDay</a>).</p>
      <p>Schemes like these grow where real advice is hard to reach. Registered advisers exist, but most people don't know how to find one, what it will cost, or how to tell them apart from a convincing fake.</p>
      <p class="mb-0">${c.name} is our answer: a simple way to find a registered adviser who fits, see the price up front, and arrive at the first call prepared.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Help every working Nigerian get their first piece of financial advice from someone registered to give it.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Building initial product</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what early users, advisers and legal advice teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The matching platform, the architecture on AWS, and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Settle &amp; pilot</h3><p>Confirm our regulatory position, set naira prices, and pilot with a small group of registered advisers and early users.</p></li>
      <li><span class="when">Then</span><h3>Launch</h3><p>Open to the public in ${esc(c.firstMarket)}, with a mobile app to follow.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('badge')}</div><h3>Registered or not listed</h3><p>No exceptions for advisers who would pay well.</p></div>
      <div class="card reveal"><div class="ico">${icon('eye')}</div><h3>Show the why</h3><p>Every match and every warning comes with its reasons.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Your data, your call</h3><p>Nothing about your money is shared without your say-so.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for early users, SEC-registered advisers and partners in Nigeria.')}
`
});
