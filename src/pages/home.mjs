import { icon, esc, badge, yes, no, part, ctaBand, founderCards, matchCard, profileCard, scamCard, bookingCard, shortlistCard } from '../lib.mjs';
import { STATS, SOURCE_NOTE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: find a registered investment adviser you can trust`,
  description: `${c.name} is building a platform that matches everyday Nigerians with SEC-registered investment advisers: share your numbers once, get a one-page money profile, and book a fixed-price first session. In development; early access open.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · early access open in ${esc(c.firstMarket)}</span>
      <h1>Good advice, from someone <em>who's allowed to give it.</em></h1>
      <p class="lede">${c.name} matches salaried professionals, small business owners and first-time investors with SEC-registered investment advisers. Tell us your income, spending and goals once. We turn them into a one-page money profile, suggest advisers who fit, and you book a fixed-price first session.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Explore the live demo</a>
      </div>
      <p class="hero-note">${c.name} does not give financial advice and never holds your money. The cards shown here are from the demo, on fictional sample data.</p>
    </div>
    <div class="hero-cards">
      ${matchCard(0, { title: 'Your best match · demo' })}
      ${profileCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('briefcase')}Salaried professionals</li>
      <li>${icon('store')}Small business owners</li>
      <li>${icon('seed')}First-time investors</li>
      <li>${icon('badge')}SEC-registered advisers</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Registered only</b><p>Advisers must show SEC registration before they can list. ${badge('dev')}</p></div>
      <div class="hl"><b>One page</b><p>Your numbers and goals, summarised for the adviser before the first call. ${badge('dev')}</p></div>
      <div class="hl"><b>Fixed price</b><p>A one-off first consultation at a price you see before you book, with no minimum to invest. ${badge('dev')}</p></div>
      <div class="hl"><b>Scam signals</b><p>Flags guaranteed-return promises and unregistered names in messages you share. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Getting advice is hard. <em>Getting scammed is easy.</em></h2>
      <p class="lede">Most Nigerians who want to grow their money never speak to a registered adviser. They don't know where to find one, worry about fees and minimums, and can't tell a licensed firm from a convincing fake. Meanwhile, schemes that promise impossible returns spread through WhatsApp groups and social media.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${s.figure}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Why the usual routes fail</h3><p class="muted">Bank relationship managers mostly serve wealthy clients. Savings apps help you put money aside but don't plan with you. Advice from friends, influencers and group chats is free, but nobody is accountable for it, and checking a firm's registration takes effort most people don't spend.</p></div>
      <div><h3>What it costs</h3><p class="muted">People leave money idle, pick products that don't match their goals, or lose savings to schemes that were never registered. And registered advisers struggle to reach the everyday clients who need them most.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From guesswork to a booked session.</h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>You ask around, or follow whoever is loudest online.</span></li>
        <li>${icon('x')}<span>You can't easily tell if a firm is registered.</span></li>
        <li>${icon('x')}<span>Fees and minimums are unclear until you're already in a meeting.</span></li>
        <li>${icon('x')}<span>You explain your whole situation from scratch to every adviser.</span></li>
        <li>${icon('x')}<span>“Guaranteed returns” offers arrive with nothing to check them against.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>A short list of advisers who fit your goals, budget, city and language.</span></li>
        <li>${icon('check')}<span>Only advisers whose SEC registration has been checked can list.</span></li>
        <li>${icon('check')}<span>The first session's price and any minimum are shown before you book.</span></li>
        <li>${icon('check')}<span>The adviser reads your one-page money profile before the call, if you agree.</span></li>
        <li>${icon('check')}<span>Paste a message or offer and see its warning signs.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Six parts, one honest path to advice.</h2><p class="lede">All six are in development. See each one in detail on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#verified-advisers"><div class="ico">${icon('badge')}</div><h3>Verified adviser profiles</h3><p class="muted">Registration, specialties, fees, minimums and reviews in one place.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#money-profile"><div class="ico c">${icon('file')}</div><h3>Money profile</h3><p class="muted">Your income, spending and goals on one page, in plain words.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#matching"><div class="ico">${icon('target')}</div><h3>Matching</h3><p class="muted">Ranked by goals, budget, location and language, with the reasons shown.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#first-session"><div class="ico c">${icon('wallet')}</div><h3>Fixed-price first session</h3><p class="muted">A one-off consultation, with no asset minimum to get started.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#scam-alerts"><div class="ico">${icon('alert')}</div><h3>Scam-signal alerts</h3><p class="muted">Warnings on guaranteed returns, pressure and unregistered names.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#booking"><div class="ico c">${icon('calendar')}</div><h3>Booking &amp; follow-up</h3><p class="muted">Scheduling, video calls, a shared plan and check-ins.</p><span class="arrow-link">More</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>Five steps from “where do I start?” <em>to a plan.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Share once</h3><p>Income, spending, savings and goals, in a short form.</p></li>
      <li><h3>See your profile</h3><p>A one-page summary of your numbers, in plain words.</p></li>
      <li><h3>Get matched</h3><p>A short list of registered advisers, with the reasons each one fits.</p></li>
      <li><h3>Book a session</h3><p>Pick a time at a fixed price. Choose whether to share your profile.</p></li>
      <li><h3>Follow up</h3><p>A shared plan and check-ins. Your money stays with licensed institutions.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Who it's for</span>
      <h2>For people who want a plan, and the advisers who can make one.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#professionals">Salaried professionals</a> with a steady income and no plan for it yet.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#business-owners">Small business owners</a> mixing business and personal money.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#first-time-investors">First-time investors</a> who want to start safely.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#advisers">SEC-registered advisers</a> looking for new clients who arrive prepared.</span></li>
      </ul>
    </div>
    <div class="reveal">${shortlistCard(3)}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How people find advice today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of finding financial advice</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Friends, groups &amp; social media</th><th scope="col">Searching for a firm yourself</th><th scope="col">Bank relationship manager</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Adviser's registration checked</th><td>${no()}</td><td>${part('If you check')}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Choice across firms</th><td>${part('Whoever is nearby')}</td><td>${yes()}</td><td>${no('One bank')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Price known before the first meeting</th><td>${part('Free, but no accountability')}</td><td>${part('Varies')}</td><td>${part('Varies')}</td><td class="col-us">${yes('Fixed first-session price')}</td></tr>
          <tr><th scope="row">Open to small savers</th><td>${yes()}</td><td>${part('Minimums vary')}</td><td>${part('Often for larger clients')}</td><td class="col-us">${yes('No minimum for the first session')}</td></tr>
          <tr><th scope="row">Adviser prepared before the call</th><td>${no()}</td><td>${no()}</td><td>${part('Uses bank data')}</td><td class="col-us">${yes('Money profile, with consent')}</td></tr>
          <tr><th scope="row">Warning signs flagged in offers</th><td>${no()}</td><td>${no()}</td><td>${part('Sometimes')}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of finding advice, not named companies. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI that summarises and warns. <em>Never advises.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Turns the numbers you type into a one-page money profile.</li><li>Explains why each adviser was suggested.</li><li>Points out warning signs in messages and offers you share.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Recommend an investment, product or amount.</li><li>Fill in numbers you didn't give it.</li><li>Rank an adviser higher because they paid.</li><li>Touch, hold or move your money.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/demo/#/check">Try the scam-signal check in the demo</a></p>
    </div>
    <div class="reveal">${scamCard(0)}<p class="mock-caption">Sample data. In the demo, these checks are simple rules, not AI.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Trust &amp; safety</span><h2>Built around a few hard rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('badge')}</div><h3>Registered advisers only</h3><p class="muted">No SEC registration, no listing. Unregistered advisers can't list.</p></div>
      <div class="card reveal"><div class="ico c">${icon('wallet')}</div><h3>We never hold money</h3><p class="muted">${esc(c.name)} verifies, matches and books. Licensed institutions handle money.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Your profile, your choice</h3><p class="muted">An adviser sees your money profile only after you agree to share it.</p></div>
      <div class="card reveal"><div class="ico c">${icon('tag')}</div><h3>Sponsored is labelled</h3><p class="muted">Paid placement is marked “Sponsored” and never changes how matches are ranked.</p></div>
      <div class="card reveal"><div class="ico">${icon('ban')}</div><h3>No advice from us</h3><p class="muted">Advice comes from the registered adviser you choose, not from ${esc(c.name)} or its AI.</p></div>
      <div class="card reveal"><div class="ico c">${icon('eye')}</div><h3>Reasons, not black boxes</h3><p class="muted">Every match and every warning shows why.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about trust &amp; safety</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${bookingCard()}</div>
    <div>
      <span class="label">Pricing</span>
      <h2>Free for people looking for advice.</h2>
      <p class="lede">Advisers pay to list and when a new client signs on. Each adviser sets their own first-session price, and you see it before you book. Our prices aren't set yet.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Building initial product</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
