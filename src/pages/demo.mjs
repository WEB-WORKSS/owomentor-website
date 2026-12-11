import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: build a money profile, see matched advisers with reasons, book a fixed-price first session, and check a message for scam signals.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Find your adviser. <em>On sample data.</em></h1>
    <p class="lede">Adjust the sample money profile, see who you'd be matched with and why, book a first session, and check a suspicious offer for warning signs.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The user, advisory firms, registration references (starting DEMO), fees, reviews and messages are fictional. Profiles, matches and scam checks use simple rules in your browser, not AI. Nothing here is financial advice, no booking is real and no money moves. ${c.name} itself is in development. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Want the real thing?</h2><p>Join the early-access list, or apply to list as a registered adviser.</p></div>
      <div class="btn-row"><a class="btn btn-clay" href="/contact/?plan=user">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=adviser">I'm an adviser</a></div>
    </div>
  </div>
</section>
`
});
