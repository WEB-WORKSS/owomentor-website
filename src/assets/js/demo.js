// OwoMentor in-browser demo. SAMPLE DATA ONLY. No AI, no network calls, no real bookings.
import { ADVISERS, SAMPLE_USER, SAMPLE_MESSAGES, SAMPLE_REGISTER, GOALS, LANGS, CITIES, RISK, moneyProfile, match, scamCheck, naira } from './model.js';

const KEY = 'owomentor-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SLOTS = ['Mon 10:00', 'Mon 15:30', 'Tue 09:00', 'Tue 14:00', 'Wed 11:00', 'Thu 16:00'];
const FIT = { strong: ['c-ok', 'Strong fit'], partial: ['c-warn', 'Partial fit'], weak: ['c-risk', 'Weak fit'] };
const LEVEL = { clear: ['c-ok', 'No warning signs found'], caution: ['c-warn', 'Be careful'], high: ['c-risk', 'High risk: likely scam'] };
const chip = ([cls, t]) => `<span class="chip ${cls}">${t}</span>`;
const short = (a) => a.firm.split(' ').slice(0, 2).map((w) => w[0]).join('');
const ic = { check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>' };

function fresh() { return { user: JSON.parse(JSON.stringify(SAMPLE_USER)), bookings: [], seq: 1000, slot: {}, share: {}, msg: SAMPLE_MESSAGES[0].text, checked: null, firmQ: '', firmR: null, flash: '' }; }
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };

const route = () => { const h = location.hash.replace(/^#\/?/, ''); const [view, id] = h.split('/'); return { view: view || 'profile', id }; };

function tabs(view) {
  const T = [['profile', '1 · Money profile'], ['matches', '2 · Matches'], ['bookings', `3 · Bookings${S.bookings.filter((b) => b.status !== 'cancelled').length ? ` (${S.bookings.filter((b) => b.status !== 'cancelled').length})` : ''}`], ['check', 'Scam-signal check']];
  const cur = view === 'adviser' ? 'matches' : view;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo sections">${T.map(([k, l]) => `<a href="#/${k}"${cur === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav><button type="button" class="btn btn-line btn-sm" data-act="reset">Reset demo</button></div>`;
}

function profilePanel() {
  const m = moneyProfile(S.user);
  return `<div class="mock"><div class="mock-bar"><span class="mock-title">Your money profile</span><span class="tag">Demo · Sample data</span></div><div class="mock-body">
    <dl class="kv"><dt>Monthly take-home</dt><dd>${naira(S.user.income)}</dd><dt>Monthly spending</dt><dd>${naira(S.user.expenses)}</dd><dt>Savings today</dt><dd>${naira(S.user.savings)}</dd><dt>Left each month</dt><dd style="color:${m.surplus > 0 ? 'var(--ok)' : 'var(--risk)'}">${naira(m.surplus)}</dd></dl>
    <ul class="profile-note">${m.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:12px 0 0">Describes your numbers only. No product suggestions: that's for the adviser you choose.</p>
  </div></div>`;
}

function viewProfile() {
  const u = S.user;
  const num = (k, label) => `<div class="field"><label for="u-${k}">${label} (₦)</label><input id="u-${k}" type="number" min="0" step="1000" inputmode="numeric" data-k="${k}" value="${u[k]}"></div>`;
  return `<div class="demo-grid">
    <form class="card demo-form" id="profile-form" onsubmit="return false">
      <h2 class="demo-h">Tell us about you</h2>
      <p class="small muted">Prefilled with a sample user. Change anything; the profile updates as you type.</p>
      <div class="form-grid">
        ${num('income', 'Take-home pay per month')}${num('expenses', 'Spending per month')}${num('savings', 'Savings today')}${num('budget', 'Budget for a first session')}
        <fieldset class="field full"><legend>Goals</legend><div class="opts">${Object.entries(GOALS).map(([k, l]) => `<label class="opt"><input type="checkbox" data-goal="${k}"${u.goals.includes(k) ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>
        <div class="field"><label for="u-horizon">Time horizon</label><select id="u-horizon" data-k="horizon">${[1, 2, 3, 5, 10, 15].map((y) => `<option value="${y}"${+u.horizon === y ? ' selected' : ''}>${y} year${y > 1 ? 's' : ''}</option>`).join('')}</select></div>
        <div class="field"><label for="u-risk">Comfort with risk</label><select id="u-risk" data-k="risk">${Object.entries(RISK).map(([k, l]) => `<option value="${k}"${u.risk === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="u-lang">Preferred language</label><select id="u-lang" data-k="lang">${LANGS.map((l) => `<option${u.lang === l ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="u-city">City</label><select id="u-city" data-k="city">${CITIES.map((l) => `<option${u.city === l ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field full"><label class="check"><input type="checkbox" id="u-online" data-k="online"${u.online ? ' checked' : ''}><span>I'm happy to meet an adviser online</span></label></div>
      </div>
    </form>
    <div class="demo-side"><div id="profile-panel">${profilePanel()}</div><a class="btn btn-primary mt-2" href="#/matches">See my matches →</a></div>
  </div>`;
}

function viewMatches() {
  const list = match(S.user);
  return `<div class="demo-head"><h2 class="demo-h">Advisers for your profile</h2><p class="small muted">Ranked by goals, first-session budget, minimums, language and location. Sponsored firms are labelled and ranked by fit like everyone else. <a href="#/profile">Edit profile</a></p></div>
  <ol class="match-list">${list.map(({ a, fit, reasons, misses }, i) => `<li class="card match">
    <div class="adv"><span class="adv-av" aria-hidden="true">${short(a)}</span><div><h3 class="m-name"><span class="rank">#${i + 1}</span> ${esc(a.firm)} ${a.sponsored ? '<span class="badge badge-sponsored">Sponsored</span>' : ''}</h3><span class="verified">${ic.check}Registration checked</span><span class="reg mono">${a.reg}</span></div>${chip(FIT[fit])}</div>
    <ul class="reasons">${reasons.map((x) => `<li>${esc(x)}</li>`).join('')}${misses.map((x) => `<li class="miss">${esc(x)}</li>`).join('')}</ul>
    <div class="m-foot"><span class="small muted">★ ${a.rating} · ${a.reviews} reviews (sample) · First session ${naira(a.fee)}</span><a class="btn btn-line btn-sm" href="#/adviser/${a.id}">View &amp; book</a></div>
  </li>`).join('')}</ol>`;
}

function viewAdviser(id) {
  const a = ADVISERS.find((x) => x.id === id);
  if (!a) return `<div class="card"><h2 class="demo-h">Adviser not found</h2><p><a href="#/matches">Back to matches</a></p></div>`;
  const r = match(S.user).find((x) => x.a.id === id);
  const slot = S.slot[id]; const share = S.share[id] !== false;
  return `<p class="small"><a href="#/matches">← Back to matches</a></p>
  <div class="demo-grid">
    <div class="card">
      <div class="adv"><span class="adv-av" aria-hidden="true">${short(a)}</span><div><h2 class="demo-h" style="margin:0">${esc(a.firm)} ${a.sponsored ? '<span class="badge badge-sponsored">Sponsored</span>' : ''}</h2><span class="verified">${ic.check}Registration checked on the sample register</span></div>${chip(FIT[r.fit])}</div>
      <dl class="kv" style="margin-top:18px"><dt>Registration ref.</dt><dd class="mono">${a.reg}</dd><dt>Specialties</dt><dd>${a.specialties.map((s) => GOALS[s]).join(', ')}</dd><dt>How they charge</dt><dd>${esc(a.model)}</dd><dt>First session (fixed)</dt><dd>${naira(a.fee)}</dd><dt>Minimum to manage</dt><dd>${a.min ? naira(a.min) : 'None'}</dd><dt>Offices</dt><dd>${a.cities.join(', ')}${a.online ? ' · meets online' : ''}</dd><dt>Languages</dt><dd>${a.langs.join(', ')}</dd><dt>Reviews (sample)</dt><dd>★ ${a.rating} from ${a.reviews}</dd></dl>
      <h3 class="small" style="margin:18px 0 6px">Why this match</h3>
      <ul class="reasons">${r.reasons.map((x) => `<li>${esc(x)}</li>`).join('')}${r.misses.map((x) => `<li class="miss">${esc(x)}</li>`).join('')}</ul>
    </div>
    <div class="card">
      <h2 class="demo-h">Book a first session</h2>
      <p class="small muted">45-minute video call at a fixed price of <b>${naira(a.fee)}</b>. In the demo nothing is paid.</p>
      <div class="slots" role="group" aria-label="Choose a time">${SLOTS.map((s) => `<button type="button" data-slot="${s}" aria-pressed="${slot === s}"${slot === s ? ' class="on"' : ''}>${s}</button>`).join('')}</div>
      <label class="check mt-2"><input type="checkbox" id="share" data-share="${id}"${share ? ' checked' : ''}><span>Share my money profile with ${esc(a.firm)} before the call</span></label>
      <p class="err small" id="book-err" aria-live="polite"></p>
      <button type="button" class="btn btn-primary" data-act="book" data-id="${id}">Book for ${naira(a.fee)}</button>
    </div>
  </div>`;
}

function viewBookings() {
  const flash = S.flash ? `<div class="flash" role="status">${esc(S.flash)}</div>` : '';
  S.flash = ''; save();
  if (!S.bookings.length) return `${flash}<div class="card empty"><h2 class="demo-h">No bookings yet</h2><p class="muted">Pick an adviser from your matches and choose a time.</p><a class="btn btn-primary" href="#/matches">See matches</a></div>`;
  return `${flash}<div class="demo-head"><h2 class="demo-h">Your bookings</h2><p class="small muted">Fictional bookings, saved only in this browser.</p></div>
  <ul class="book-list">${S.bookings.slice().reverse().map((b) => { const a = ADVISERS.find((x) => x.id === b.adviser); return `<li class="card book ${b.status}">
    <div class="b-head"><div><span class="mono small">${b.ref}</span><h3>${esc(a.firm)}</h3><span class="small muted">${b.slot} · ${naira(a.fee)} · video call</span></div>${b.status === 'cancelled' ? chip(['c-risk', 'Cancelled']) : b.status === 'held' ? chip(['c-ok', 'Session held']) : chip(['c-indigo', 'Booked'])}</div>
    <p class="small" style="margin:10px 0">Money profile: ${b.shared ? '<b>shared with this adviser</b>' : '<b>not shared</b>'}${b.views ? ` · viewed ${b.views} time${b.views > 1 ? 's' : ''} (sample log)` : ''}</p>
    ${b.status === 'held' ? `<div class="plan-box"><h4>Shared plan (sample adviser notes)</h4><ol class="tl"><li><time>Week 0</time><span>Build an emergency fund first: aim for 3 months of spending.</span></li><li><time>Week 2</time><span>Check-in: has the monthly transfer been set up?</span></li><li><time>Week 6</time><span>Review school-fees goal and timeline together.</span></li><li><time>Month 3</time><span>Second session suggested. You decide.</span></li></ol><p class="small muted mb-0">In the product, these notes come from the adviser, not from ${'OwoMentor'} or AI.</p></div>` : ''}
    ${b.status === 'booked' ? `<div class="btn-row"><button type="button" class="btn btn-line btn-sm" data-act="toggle-share" data-ref="${b.ref}">${b.shared ? 'Withdraw profile access' : 'Share my profile'}</button><button type="button" class="btn btn-line btn-sm" data-act="held" data-ref="${b.ref}">Mark session held</button><button type="button" class="btn btn-line btn-sm" data-act="cancel" data-ref="${b.ref}">Cancel booking</button></div>` : ''}
  </li>`; }).join('')}</ul>`;
}

function result(r) {
  if (!r) return '';
  return `<div class="card result ${r.level}"><div>${chip(LEVEL[r.level])}</div>${r.flags.length ? `<ul class="flags">${r.flags.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : '<p class="small muted" style="margin:10px 0 0">No warning phrases found. That doesn\'t prove an offer is safe: check the firm\'s registration with the SEC before you pay anyone.</p>'}</div>`;
}

function viewCheck() {
  const fr = S.firmR;
  return `<div class="demo-grid">
    <div class="card">
      <h2 class="demo-h">Check a message or offer</h2>
      <p class="small muted">Paste a WhatsApp message, an advert or an adviser's message. Or try a sample:</p>
      <div class="btn-row">${SAMPLE_MESSAGES.map((m, i) => `<button type="button" class="btn btn-line btn-sm" data-sample="${i}">${esc(m.label)}</button>`).join('')}</div>
      <div class="field mt-2"><label for="msg">Message</label><textarea id="msg" rows="6">${esc(S.msg)}</textarea></div>
      <button type="button" class="btn btn-primary mt-1" data-act="check">Check for warning signs</button>
      <div id="check-result" class="mt-2">${result(S.checked)}</div>
    </div>
    <div class="card">
      <h2 class="demo-h">Is this firm registered?</h2>
      <p class="small muted">Searches the demo's sample register of ${SAMPLE_REGISTER.length} fictional firms. In the product, registration would be checked against SEC records.</p>
      <div class="field"><label for="firm">Firm name</label><input id="firm" value="${esc(S.firmQ)}" placeholder="e.g. Northfield Capital Advisory"></div>
      <button type="button" class="btn btn-line mt-1" data-act="firm">Check name</button>
      <div class="mt-2" id="firm-result" aria-live="polite">${fr ? (fr.found ? `<div class="flash ok">${ic.check} <b>${esc(fr.found)}</b> is on the sample register.</div>` : `<div class="flash bad"><b>Not found</b> on the sample register. Don't pay or share details until you've checked the firm with the SEC.</div>`) : ''}</div>
      <p class="small muted mt-2 mb-0">Warnings are prompts to stop and check, not legal findings about anyone.</p>
    </div>
  </div>`;
}

function render() {
  const { view, id } = route();
  const body = view === 'matches' ? viewMatches() : view === 'adviser' ? viewAdviser(id) : view === 'bookings' ? viewBookings() : view === 'check' ? viewCheck() : viewProfile();
  app.innerHTML = tabs(view) + `<div class="demo-body">${body}</div>`;
}

app.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'msg') { S.msg = t.value; save(); return; }
  if (t.id === 'firm') { S.firmQ = t.value; save(); return; }
  if (!t.closest('#profile-form')) return;
  if (t.dataset.goal) { const g = t.dataset.goal; S.user.goals = t.checked ? [...new Set([...S.user.goals, g])] : S.user.goals.filter((x) => x !== g); }
  else if (t.dataset.k) { const k = t.dataset.k; S.user[k] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? Math.max(0, +t.value || 0) : (k === 'horizon' ? +t.value : t.value); }
  save();
  document.getElementById('profile-panel').innerHTML = profilePanel();
});
app.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.share) { S.share[t.dataset.share] = t.checked; save(); }
});

app.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const act = b.dataset.act;
  if (b.dataset.slot) { const { id } = route(); S.slot[id] = b.dataset.slot; save(); render(); return; }
  if (b.dataset.sample) { S.msg = SAMPLE_MESSAGES[+b.dataset.sample].text; S.checked = scamCheck(S.msg); save(); render(); return; }
  if (act === 'reset') { S = fresh(); save(); location.hash = '#/profile'; render(); return; }
  if (act === 'check') { S.checked = scamCheck(S.msg); save(); document.getElementById('check-result').innerHTML = result(S.checked); return; }
  if (act === 'firm') { const q = S.firmQ.trim().toLowerCase(); const a = q && ADVISERS.find((x) => x.firm.toLowerCase() === q || (q.length > 5 && x.firm.toLowerCase().includes(q))); S.firmR = q ? { found: a ? a.firm : '' } : null; save(); render(); return; }
  if (act === 'book') {
    const id = b.dataset.id; const slot = S.slot[id];
    if (!slot) { document.getElementById('book-err').textContent = 'Choose a time first.'; return; }
    S.seq += 1; const shared = S.share[id] !== false;
    S.bookings.push({ ref: `DEMO-BK-${S.seq}`, adviser: id, slot, shared, views: shared ? 1 : 0, status: 'booked' });
    S.flash = `Booked ${slot} with ${ADVISERS.find((x) => x.id === id).firm} (sample booking DEMO-BK-${S.seq}). No payment was taken.`;
    delete S.slot[id]; save(); location.hash = '#/bookings'; return;
  }
  const bk = b.dataset.ref && S.bookings.find((x) => x.ref === b.dataset.ref);
  if (bk && act === 'toggle-share') { bk.shared = !bk.shared; if (bk.shared) bk.views += 1; S.flash = bk.shared ? 'Your money profile is shared with this adviser again.' : 'Profile access withdrawn. The adviser can no longer open your money profile.'; }
  if (bk && act === 'held') { bk.status = 'held'; S.flash = 'Session marked as held. The adviser\'s sample plan is below.'; }
  if (bk && act === 'cancel') { bk.status = 'cancelled'; bk.shared = false; S.flash = 'Booking cancelled. Profile access was removed with it.'; }
  if (bk) { save(); render(); }
});

window.addEventListener('hashchange', () => { render(); app.scrollIntoView({ block: 'start' }); });
render();
