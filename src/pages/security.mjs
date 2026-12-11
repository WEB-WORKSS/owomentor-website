import { icon, esc, badge, ctaBand } from '../lib.mjs';
import { STATS, ISA } from './shared.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Trust & safety: registration, consent and data handling',
  crumb: 'Trust & safety',
  description: `How ${c.name} is designed to protect people looking for advice: registered advisers only, no client money held, consent before an adviser sees your money profile, labelled sponsorship, and limits on what the AI may do.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Trust &amp; safety</span>
    <h1>A platform about trust <em>has to earn it first.</em></h1>
    <p class="lede">These are the rules ${esc(c.name)} is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six rules.</h2></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('badge')}</div><h3>Registered advisers only</h3><p>Advisers must give their SEC registration details before listing, and a person on our team checks them. Profiles show the registration reference so anyone can check it with the SEC too. The SEC itself advises the public to verify registration before investing (<a class="text-link" href="${STATS[2].url}" rel="noopener" target="_blank">SEC notice</a>).</p></div>
      <div class="card"><div class="ico c">${icon('wallet')}</div><h3>We never hold your money</h3><p>${esc(c.name)} verifies, matches and books. It has no wallet and no investment account. If you invest, you pay a licensed institution directly.</p></div>
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Consent before sharing</h3><p>Your money profile stays private until you choose to share it with an adviser you've booked. You can withdraw that consent, and every view is logged.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>No advice from us</h3><p>${esc(c.name)} and its AI describe numbers and explain matches. Only the registered adviser you choose gives advice.</p></div>
      <div class="card"><div class="ico">${icon('tag')}</div><h3>Sponsored is labelled</h3><p>Advisers may pay for featured placement. It's always marked “Sponsored” and never changes the order of your matches.</p></div>
      <div class="card"><div class="ico c">${icon('alert')}</div><h3>Warnings, not verdicts</h3><p>A scam-signal warning is a prompt to stop and check. It isn't a legal finding about a person or firm.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Bedrock with Guardrails. Its job is narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Summarise the numbers you typed into a one-page profile.</li><li>Explain, in plain words, why an adviser was matched.</li><li>Point out warning phrases in a message you paste.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Recommend a product, fund, asset or amount.</li><li>Predict returns.</li><li>Invent or estimate numbers you didn't give.</li><li>Change the ranking of matches.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Who can see it</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Your money profile</th><td>You; an adviser you booked, only with consent</td><td>Encrypted at rest; each view logged; delete it any time</td></tr>
          <tr><th scope="row">Bookings and session notes</th><td>You and that adviser</td><td>Encrypted; kept until you delete your account</td></tr>
          <tr><th scope="row">Messages you check for scams</th><td>Only you</td><td>Checked, then not stored unless you save the result</td></tr>
          <tr><th scope="row">Adviser registration documents</th><td>Our verification team</td><td>Private storage; used only to check registration</td></tr>
          <tr><th scope="row">Bank or card details</th><td>Never stored by ${esc(c.name)}</td><td>Handled by a licensed payment provider</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>How registration is checked.</b> Whether we can check against an official SEC list, or must check each adviser by hand, is still to be confirmed.</span></li>
      <li>${icon('clock')}<span><b>Our own regulatory position.</b> ${esc(ISA.text)} (<a class="text-link" href="${ISA.url}" rel="noopener" target="_blank">${esc(ISA.source)}</a>). Whether a matching platform like ${esc(c.name)} needs its own registration is an open question that has to be settled with legal advice before launch.</span></li>
      <li>${icon('clock')}<span><b>Data protection.</b> Registration with Nigeria's data protection regulator, if required, and a data protection review are still to be done.</span></li>
      <li>${icon('clock')}<span><b>Certifications.</b> ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about safety?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
