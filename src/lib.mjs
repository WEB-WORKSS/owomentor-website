// Shared layout, icons and product visuals for the OwoMentor site build.
import { ADVISERS, SAMPLE_USER, SAMPLE_MESSAGES, GOALS, moneyProfile, match, scamCheck, naira } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  badge: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  store: '<path d="M3 9 4.5 4h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 14v7h14v-7"/>',
  seed: '<path d="M12 22V12M12 12C12 7 8 4 3 4c0 5 4 8 9 8zM12 12c0-4 3-7 8-7 0 4-3 7-8 7z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><path d="M7.5 7.5h.01"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: two linked rings (a person and their mentor) ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="12" cy="16" r="8.5" fill="none" stroke="#27318a" stroke-width="3.6"/><circle cx="20" cy="16" r="8.5" fill="none" stroke="#c2552b" stroke-width="3.6"/><path d="M16 9.3a8.5 8.5 0 0 1 0 13.4" fill="none" stroke="#27318a" stroke-width="3.6"/><circle cx="16" cy="16" r="1.8" fill="#1c1a2e"/></svg>`;
}

/* ---------------- Badges ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'], sponsored: ['badge-sponsored', 'Sponsored'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;
const FIT = { strong: ['c-ok', 'Strong fit'], partial: ['c-warn', 'Partial fit'], weak: ['c-risk', 'Weak fit'] };
export const fitChip = (k) => `<span class="chip ${FIT[k][0]}">${FIT[k][1]}</span>`;
const LEVEL = { clear: ['c-ok', 'No warning signs found'], caution: ['c-warn', 'Be careful'], high: ['c-risk', 'High risk: likely scam'] };
export const levelChip = (k) => `<span class="chip ${LEVEL[k][0]}">${LEVEL[k][1]}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Trust & safety'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
      ${c.companyLinkedin ? `<div><a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></div>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">Owo<b>Mentor</b></span></a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Request early access</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">Owo<b>Mentor</b></span></a>
        <p>Find a registered investment adviser you can trust. A matching platform for everyday savers and investors, starting in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#verified-advisers">Verified advisers</a></li><li><a href="/product/#money-profile">Money profile</a></li><li><a href="/product/#matching">Matching</a></li><li><a href="/product/#scam-alerts">Scam-signal alerts</a></li><li><a href="/product/#booking">Booking &amp; follow-up</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#professionals">Salaried professionals</a></li><li><a href="/solutions/#business-owners">Small business owners</a></li><li><a href="/solutions/#first-time-investors">First-time investors</a></li><li><a href="/solutions/#advisers">Investment advisers</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Trust &amp; safety</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and not yet available. It does not give financial advice, and it never holds, moves or invests your money: advice comes from the registered advisers you choose, and money stays with licensed institutions. The demo runs on fictional sample data.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Find a registered adviser you can trust.',
    description: 'OwoMentor is building a platform that matches everyday Nigerians with SEC-registered investment advisers, using a one-page money profile, clear fixed-price first consultations and scam-signal alerts. It never holds client money.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#161c52">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..600,0..100;1,9..144,400..600,0..100&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Azeret+Mono:wght@500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Help us build OwoMentor', text = 'We are looking for early users in Nigeria who want a trustworthy adviser, and SEC-registered advisers who want to reach them.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-clay" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Explore the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const short = (a) => a.firm.split(' ').slice(0, 2).map((w) => w[0]).join('');
export const getAdv = (id) => ADVISERS.find((a) => a.id === id);

export function profileCard() {
  const u = SAMPLE_USER; const m = moneyProfile(u);
  return `<div class="mock" role="img" aria-label="Sample one-page money profile: monthly income, expenses, savings, goals and a plain summary of the numbers.">
    <div class="mock-bar"><span class="mock-title">Money profile · sample user</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <dl class="kv"><dt>Monthly take-home</dt><dd>${naira(u.income)}</dd><dt>Monthly spending</dt><dd>${naira(u.expenses)}</dd><dt>Savings today</dt><dd>${naira(u.savings)}</dd><dt>Left each month</dt><dd style="color:var(--ok)">${naira(m.surplus)}</dd></dl>
      <ul class="profile-note">${m.notes.slice(0, 3).map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    </div>
  </div>`;
}

export function matchCard(rank = 0, { title } = {}) {
  const r = match(SAMPLE_USER)[rank]; const a = r.a;
  return `<div class="mock" role="img" aria-label="Sample adviser match: ${esc(a.firm)}, a fictional SEC-registered firm, with the reasons it fits the sample profile.">
    <div class="mock-bar"><span class="mock-title">${title || `Match #${rank + 1} for the sample profile`}</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div class="adv"><span class="adv-av" aria-hidden="true">${short(a)}</span><div><h4>${esc(a.firm)}</h4><span class="verified">${icon('badge')}Registration checked</span><span class="reg mono">${a.reg}</span></div>${fitChip(r.fit)}</div>
      <ul class="reasons">${r.reasons.slice(0, 4).map((x) => `<li>${esc(x)}</li>`).join('')}${r.misses.map((x) => `<li class="miss">${esc(x)}</li>`).join('')}</ul>
    </div>
  </div>`;
}

export function shortlistCard(n = 3) {
  const rows = match(SAMPLE_USER).slice(0, n);
  return `<div class="mock" role="img" aria-label="Sample shortlist of matched advisers, each with a fit label and session fee.">
    <div class="mock-bar"><span class="mock-title">Your shortlist</span><span class="tag">Demo data</span></div>
    <div class="mock-body" style="padding:4px 16px">${rows.map(({ a, fit }, i) => `<div style="display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:11px 0;${i ? 'border-top:1px solid var(--line)' : ''}"><b style="font-weight:700">${esc(a.firm)}</b>${fitChip(fit)}<span class="small muted">First session ${naira(a.fee)} · ${a.min ? `minimum ${naira(a.min)}` : 'no minimum'}</span></div>`).join('')}</div>
  </div>`;
}

export function scamCard(i = 0) {
  const s = SAMPLE_MESSAGES[i]; const r = scamCheck(s.text);
  return `<div class="mock" role="img" aria-label="Sample scam-signal check on a message promising guaranteed monthly returns: rated high risk, with the reasons.">
    <div class="mock-bar"><span class="mock-title">Scam-signal check</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div class="quote">“${esc(s.text)}”</div>
      <div style="margin-top:12px">${levelChip(r.level)}</div>
      <ul class="flags">${r.flags.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    </div>
  </div>`;
}

export function bookingCard() {
  const a = getAdv('A1');
  return `<div class="mock" role="img" aria-label="Sample booking: a fixed-price first video consultation with a fictional registered adviser, with time slots to choose from.">
    <div class="mock-bar"><span class="mock-title">Book a first session · ${esc(a.firm)}</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <dl class="kv"><dt>Format</dt><dd>45-minute video call</dd><dt>Fixed price</dt><dd>${naira(a.fee)}</dd><dt>Minimum to invest</dt><dd>None</dd></dl>
      <div class="slots"><span>Tue 10:00</span><span class="on">Tue 14:00</span><span>Wed 09:30</span><span>Thu 16:00</span></div>
      <p class="small muted" style="margin:12px 0 0">Your money profile is shared with this adviser only if you tick the box.</p>
    </div>
  </div>`;
}

export function followupCard() {
  const rows = [['Week 0', 'First session held · shared plan saved'], ['Week 2', 'Check-in: emergency fund started?'], ['Week 6', 'Adviser note: review goals before school fees'], ['Month 3', 'Second session suggested · you decide']];
  return `<div class="mock" role="img" aria-label="Sample follow-up timeline after a first consultation, with check-ins and a shared plan.">
    <div class="mock-bar"><span class="mock-title">Follow-up plan</span><span class="tag">Demo data</span></div>
    <div class="mock-body"><ol class="tl">${rows.map(([t, x]) => `<li><time>${t}</time><span>${esc(x)}</span></li>`).join('')}</ol></div>
  </div>`;
}

export function adviserProfileCard(id = 'A3') {
  const a = getAdv(id);
  return `<div class="mock" role="img" aria-label="Sample adviser profile with registration reference, specialties, fees, minimum and reviews.">
    <div class="mock-bar"><span class="mock-title">Adviser profile</span><span class="tag">Demo data</span></div>
    <div class="mock-body">
      <div class="adv"><span class="adv-av" aria-hidden="true">${short(a)}</span><div><h4>${esc(a.firm)}</h4><span class="verified">${icon('badge')}Registration checked</span></div><span class="small muted">★ ${a.rating} (${a.reviews})</span></div>
      <dl class="kv" style="margin-top:14px"><dt>Registration ref.</dt><dd class="mono">${a.reg}</dd><dt>Specialties</dt><dd>${a.specialties.map((s) => GOALS[s].replace("Children's ", '')).slice(0, 3).join(', ')}</dd><dt>First session</dt><dd>${naira(a.fee)}</dd><dt>Minimum</dt><dd>${a.min ? naira(a.min) : 'None'}</dd><dt>Languages</dt><dd>${a.langs.join(', ')}</dd><dt>How they charge</dt><dd>${esc(a.model)}</dd></dl>
    </div>
  </div>`;
}

export { ADVISERS, SAMPLE_USER, naira };
