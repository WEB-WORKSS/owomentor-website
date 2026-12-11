import { icon, esc, yes, no, part, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: free for users, paid by advisers',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: free for people looking for advice; advisers pay a monthly listing fee and a fee when a new client signs on. Prices in naira are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Free to find an adviser. <em>Advisers pay to be found.</em></h1>
    <p class="lede">This is the pricing model we plan to use. Naira prices aren't set yet, and we'll agree terms in writing with early users and advisers.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> The structure below is proposed and may change after pilots. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan">
        <h3>For people</h3>
        <p class="for">Salaried professionals, business owners and first-time investors.</p>
        <p><b>Free</b> to use ${esc(c.name)}.</p>
        <ul>${li('Money profile')}${li('Matches with reasons')}${li('Scam-signal checks')}${li('Booking and follow-up plan')}${li('You pay the adviser\'s first-session price, shown before you book')}</ul>
        <a class="btn btn-line" href="/contact/?plan=user">Get early access</a>
      </article>
      <article class="plan featured">
        <span class="ribbon">For advisers</span>
        <h3>Adviser listing</h3>
        <p class="for">SEC-registered advisory firms.</p>
        <p><b>Monthly listing fee</b>, plus a <b>success fee</b> for each new client who signs on after a first session.</p>
        <ul>${li('Checked profile with registration reference')}${li('Matched clients, with their money profile when they consent')}${li('Calendar, video calls and shared plans')}${li('Optional featured placement, always labelled “Sponsored”')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=adviser">Apply to list</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compare</span><h2>What's included.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">What people and advisers get</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">People</th><th scope="col">Advisers</th></tr></thead>
        <tbody>
          <tr><th scope="row">Cost to use the platform</th><td>Free</td><td>Monthly listing fee (not set)</td></tr>
          <tr><th scope="row">Money profile</th><td>${yes('Create and control')}</td><td>${part('Read, with client consent')}</td></tr>
          <tr><th scope="row">Matching</th><td>${yes()}</td><td>${yes('Receive matched clients')}</td></tr>
          <tr><th scope="row">First-session price</th><td>Set by the adviser, shown up front</td><td>You set it</td></tr>
          <tr><th scope="row">Booking fee on paid sessions</th><td colspan="2">Optional small fee, under consideration (not set)</td></tr>
          <tr><th scope="row">Success fee</th><td>${no('None')}</td><td>Per new client who signs on (not set)</td></tr>
          <tr><th scope="row">Featured placement</th><td>${no('Not applicable')}</td><td>${part('Optional, labelled “Sponsored”')}</td></tr>
          <tr><th scope="row">Scam-signal checks</th><td>${yes()}</td><td>${yes('Run on platform messages')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} never takes a share of the money you invest, and never holds it.</p>
  </div>
</section>

${ctaBand()}
`
});
