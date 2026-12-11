import { esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Request early access',
  crumb: 'Contact',
  description: `Request early access to ${c.name} as someone looking for a registered adviser, or apply to list as an SEC-registered investment adviser in Nigeria.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Contact</span>
    <h1>Request early access.</h1>
    <p class="lede">Looking for an adviser, or an adviser looking for clients? Tell us a little about yourself. Please don't send account numbers, bank details or your full finances through this form.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">City *</label><input id="f-company" name="company" autocomplete="address-level2" required data-err="Please enter your city."><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-segment">I am</label>
          <select id="f-segment" name="segment"><option value="">Choose one</option><option>A salaried professional</option><option>A small business owner</option><option>A first-time investor</option><option>An SEC-registered adviser</option><option>A partner or investor</option><option>Other</option></select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan"><option value="user">Finding an adviser</option><option value="adviser">Listing as an adviser</option><option value="partner">Partnering with ${esc(c.name)}</option><option value="other">Something else</option></select></div>
        <div class="field"><label for="f-role">Firm name <span class="hint">(advisers only)</span></label><input id="f-role" name="role" autocomplete="organization"></div>
        <div class="field full"><label for="f-sites">SEC registration reference <span class="hint">(advisers only, optional)</span></label><input id="f-sites" name="sites"></div>
        <div class="field full"><label for="f-message">What are you looking for? <span class="hint">Optional. No account numbers, please.</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>
    <aside>
      <div class="card">
        <h2 style="font-size:1.6rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p class="muted">${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.05rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email.</li>
          <li style="margin-bottom:8px">Advisers: we ask for registration details so we can check them.</li>
          <li>Early users: we invite you when ${esc(c.name)} is ready to try.</li>
        </ol>
        <p class="small muted mt-2 mb-0">${esc(c.name)} doesn't give financial advice and will never ask you to send money.</p>
      </div>
      <div class="card mt-2"><h3 style="font-size:1.05rem">Not ready to talk?</h3><p class="muted">Try matching and the scam-signal check on sample data first.</p><a class="arrow-link" href="/demo/">Explore the live demo</a></div>
    </aside>
  </div>
</section>
`
});
