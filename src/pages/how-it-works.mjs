import { icon, esc, ctaBand, profileCard, shortlistCard, bookingCard, followupCard } from '../lib.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from your numbers to a booked session',
  crumb: 'How it works',
  description: `How ${c.name} works, step by step: share your numbers once, see a one-page money profile, get matched with registered advisers, book a fixed-price first session, then follow up with a shared plan.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps from your numbers <em>to a first call.</em></h1>
    <p class="lede">Here's the path a person takes through ${esc(c.name)}, and what happens on the adviser's side. Everything shown is in development; the visuals are from the demo, on sample data.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Share your numbers once', 'A short form, in plain language. Nothing is pulled from your bank.', ['Monthly take-home pay, spending and savings.', 'Goals such as an emergency fund, a home, school fees, retirement or your business.', 'How long you have, and how you feel about ups and downs.', 'Preferred language, your city, and whether you\'re happy to meet online.'], `<div class="mock"><div class="mock-bar"><span class="mock-title">Tell us about you</span><span class="tag">Demo data</span></div><div class="mock-body"><dl class="kv"><dt>Take-home / month</dt><dd>₦650,000</dd><dt>Spending / month</dt><dd>₦480,000</dd><dt>Goals</dt><dd>3 chosen</dd><dt>Language</dt><dd>English</dd></dl></div></div>`)}
    ${step(2, 'See your money profile', 'Your answers become one page you can read in a minute.', ['How much is left after spending, and what share of income that is.', 'How many months your savings would cover.', 'Your goals and timeline, in your own words.', 'No product suggestions. That\'s for the adviser.'], profileCard())}
    ${step(3, 'Get matched', 'A short list of registered advisers, each with the reasons it fits.', ['Ranked by goals, budget, minimums, location and language.', 'Anything that doesn\'t fit is shown too, such as a fee above your budget.', 'Sponsored advisers are labelled, and never ranked higher for paying.'], shortlistCard(3))}
    ${step(4, 'Book a fixed-price first session', 'Pick a time. See the price before you confirm.', ['A one-off consultation, usually by video call.', 'No minimum amount to invest for this first session.', 'You choose whether the adviser can read your money profile beforehand.'], bookingCard())}
    ${step(5, 'Follow up', 'A plan you keep, and reminders to act on it.', ['The adviser\'s notes and next steps in a shared plan.', 'Check-ins at the times you agree.', 'If you invest, your money goes to licensed institutions directly. ' + esc(c.name) + ' never holds it.'], followupCard())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">For advisers</span>
      <h2>The adviser's side.</h2>
      <p class="lede">Advisers apply with their SEC registration details. Once checked, they set up a profile, their first-session price and their calendar.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Apply and get checked.</b> Firm name, registration details and the people who will advise.</span></li>
      <li>${icon('check')}<span><b>Set terms up front.</b> Specialties, first-session price, minimums and languages, all shown to clients.</span></li>
      <li>${icon('check')}<span><b>Meet prepared clients.</b> Read the money profile before the call, when the client has agreed to share it.</span></li>
      <li>${icon('check')}<span><b>Keep the plan moving.</b> Notes, shared plans and check-ins after each session.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="notice neutral">${icon('info')}<p class="mb-0">${esc(c.name)} is a matching and booking platform. It doesn't give advice, sell investment products or handle client money. Those stay with SEC-registered advisers and licensed institutions. <a class="text-link" href="/security/">Read about trust &amp; safety</a>.</p></div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo walks through all five steps on a fictional user and fictional advisers.')}
`
});
