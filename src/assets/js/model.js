// OwoMentor demo model. SAMPLE DATA ONLY.
// Advisory firms, registration references, fees, reviews and the sample user
// are fictional (references start with "DEMO"). The money profile, matching and
// scam checks are simple rules written for this demo; no AI runs in the demo.
// Nothing here is financial or investment advice. Shared by /demo and the build.

export const GOALS = {
  emergency: 'Emergency fund',
  home: 'Buy or build a home',
  education: "Children's education",
  retirement: 'Retirement',
  business: 'Grow my business',
  invest: 'Start investing'
};
export const LANGS = ['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin'];
export const CITIES = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'];
export const RISK = { low: 'Careful: protect what I have', medium: 'Balanced', high: 'Comfortable with ups and downs' };

export const SAMPLE_USER = {
  income: 650000, expenses: 480000, savings: 900000, goals: ['emergency', 'education', 'invest'],
  horizon: 5, risk: 'medium', lang: 'English', city: 'Lagos', online: true, budget: 30000
};

// Fictional advisory firms. reg = sample SEC reference; fee = fixed one-off consultation (₦); min = minimum to manage (₦, 0 = none).
export const ADVISERS = [
  { id: 'A1', firm: 'Northfield Capital Advisory', reg: 'DEMO-SEC-IA-0142', specialties: ['retirement', 'invest', 'education'], fee: 25000, min: 0, cities: ['Lagos'], online: true, langs: ['English', 'Yoruba'], rating: 4.8, reviews: 41, model: 'Fixed fee per session' },
  { id: 'A2', firm: 'Harbourline Wealth Partners', reg: 'DEMO-SEC-IA-0377', specialties: ['home', 'invest', 'retirement'], fee: 50000, min: 5000000, cities: ['Lagos', 'Abuja'], online: true, langs: ['English'], rating: 4.6, reviews: 63, model: 'Fixed fee, then % of assets managed' },
  { id: 'A3', firm: 'Palmgrove Family Finance', reg: 'DEMO-SEC-IA-0215', specialties: ['education', 'emergency', 'home'], fee: 15000, min: 0, cities: ['Ibadan', 'Lagos'], online: true, langs: ['English', 'Yoruba', 'Pidgin'], rating: 4.7, reviews: 28, model: 'Fixed fee per session' },
  { id: 'A4', firm: 'Crestline SME Advisory', reg: 'DEMO-SEC-IA-0508', specialties: ['business', 'emergency', 'invest'], fee: 35000, min: 0, cities: ['Abuja', 'Kano'], online: true, langs: ['English', 'Hausa'], rating: 4.5, reviews: 19, model: 'Fixed fee per session' },
  { id: 'A5', firm: 'Eastgate Investment Counsel', reg: 'DEMO-SEC-IA-0091', specialties: ['invest', 'retirement'], fee: 40000, min: 2000000, cities: ['Port Harcourt'], online: true, langs: ['English', 'Igbo'], rating: 4.9, reviews: 52, model: 'Fixed fee, then % of assets managed' },
  { id: 'A6', firm: 'Riverbend Planning Co.', reg: 'DEMO-SEC-IA-0633', specialties: ['emergency', 'education', 'home', 'invest'], fee: 20000, min: 0, cities: ['Lagos'], online: false, langs: ['English', 'Igbo', 'Pidgin'], rating: 4.4, reviews: 12, model: 'Fixed fee per session' },
  { id: 'A7', firm: 'Sunfold Advisory Group', reg: 'DEMO-SEC-IA-0721', specialties: ['business', 'retirement', 'home'], fee: 30000, min: 1000000, cities: ['Abuja'], online: true, langs: ['English', 'Hausa'], rating: 4.6, reviews: 34, model: 'Fixed fee per session', sponsored: true },
  { id: 'A8', firm: 'Bluewater Money Coaching', reg: 'DEMO-SEC-IA-0456', specialties: ['emergency', 'invest', 'education'], fee: 10000, min: 0, cities: ['Lagos', 'Port Harcourt'], online: true, langs: ['English', 'Pidgin', 'Igbo'], rating: 4.3, reviews: 9, model: 'Fixed fee per session' }
];

const round = (n) => Math.round(n);

/** One-page money profile. Describes numbers; never recommends a product. */
export function moneyProfile(u) {
  const surplus = u.income - u.expenses;
  const rate = u.income > 0 ? Math.round((surplus / u.income) * 100) : 0;
  const cover = u.expenses > 0 ? Math.round((u.savings / u.expenses) * 10) / 10 : null;
  const notes = [];
  if (surplus <= 0) notes.push('Spending is at or above income this month. Worth raising with your adviser first.');
  else notes.push(`About ₦${round(surplus).toLocaleString('en-NG')} a month is left after expenses (${rate}% of income).`);
  if (cover !== null) notes.push(`Current savings would cover about ${cover} month${cover === 1 ? '' : 's'} of expenses.`);
  notes.push(`Goals: ${u.goals.map((g) => GOALS[g]).join(', ') || 'none chosen yet'}, over about ${u.horizon} year${u.horizon === 1 ? '' : 's'}.`);
  notes.push(`Comfort with risk: ${RISK[u.risk].toLowerCase()}.`);
  return { surplus, rate, cover, notes };
}

/** Rank advisers for a profile, with the reasons. Sponsored firms are labelled, never ranked higher for paying. */
export function match(u) {
  return ADVISERS.map((a) => {
    const reasons = [], misses = [];
    let score = 0;
    const g = u.goals.filter((x) => a.specialties.includes(x));
    score += g.length * 3; if (g.length) reasons.push(`Covers ${g.map((x) => GOALS[x].toLowerCase()).join(', ')}`); else misses.push('No overlap with your goals');
    if (a.fee <= u.budget) { score += 2; reasons.push(`One-off session ₦${a.fee.toLocaleString('en-NG')}, within your budget`); } else misses.push(`Session fee ₦${a.fee.toLocaleString('en-NG')} is above your budget`);
    if (a.min <= u.savings) { score += 1; if (a.min === 0) reasons.push('No minimum amount'); } else misses.push(`Minimum to manage ₦${a.min.toLocaleString('en-NG')}`);
    if (a.langs.includes(u.lang)) { score += 1; if (u.lang !== 'English') reasons.push(`Speaks ${u.lang}`); } else misses.push(`Doesn't list ${u.lang}`);
    if (a.cities.includes(u.city)) { score += 1; reasons.push(`Office in ${u.city}`); } else if (u.online && a.online) { score += 1; reasons.push('Meets online'); } else misses.push(`Not in ${u.city}`);
    return { a, score, reasons, misses, fit: misses.length === 0 ? 'strong' : misses.length === 1 ? 'partial' : 'weak' };
  }).sort((x, y) => y.score - x.score || y.a.rating - x.a.rating);
}

/* ---------------- Scam-signal check ---------------- */
// A tiny sample register for the demo. In the product, registration would be
// checked against SEC Nigeria records (method to be confirmed with the SEC).
export const SAMPLE_REGISTER = ADVISERS.map((a) => a.firm.toLowerCase());

export const SAMPLE_MESSAGES = [
  { label: 'Too good to be true', text: 'Join GoldStack Global today! Guaranteed 40% monthly returns, double your money in 30 days. Limited slots, pay now to secure your spot.' },
  { label: 'Pressure to move fast', text: 'Our fund manager is closing the window tonight. Send ₦500,000 to the account below and we will add a 25% bonus. Do not tell your bank.' },
  { label: 'Looks normal', text: 'Hello, thanks for booking with Northfield Capital Advisory. Before our session, please review the fee schedule attached. Returns are never guaranteed and depend on market conditions.' }
];

const PHRASES = [
  ['guaranteed', 'Promises guaranteed returns. Registered advisers do not guarantee returns.'],
  ['double your money', 'Promises to double your money, a classic Ponzi signal.'],
  ['risk-free', 'Claims to be risk-free. All investments carry risk.'],
  ['limited slots', 'Uses false scarcity to rush you.'],
  ['pay now', 'Pushes you to pay immediately.'],
  ['tonight', 'Sets an artificial deadline.'],
  ['bonus', 'Offers a bonus for paying quickly.'],
  ["don't tell", 'Asks you to keep it secret.'],
  ['do not tell', 'Asks you to keep it secret.'],
  ['recruit', 'Rewards you for recruiting others.']
];

export function scamCheck(text) {
  const t = String(text || '').toLowerCase();
  const flags = [];
  for (const [p, why] of PHRASES) if (t.includes(p) && !(p === 'guaranteed' && /never guaranteed|not guaranteed/.test(t))) flags.push(why);
  const pct = [...t.matchAll(/(\d+(?:\.\d+)?)\s*%\s*(?:a |per |every )?(month|monthly|week|weekly|day|daily)/g)];
  for (const m of pct) flags.push(`Promises ${m[1]}% per ${m[2].replace('ly', '')}. That is far beyond what regulated investments typically offer.`);
  const days = t.match(/in (\d+) days/);
  if (days && /double|100%|triple/.test(t)) flags.push(`Promises to multiply money in ${days[1]} days.`);
  const named = SAMPLE_REGISTER.some((f) => t.includes(f));
  const asksMoney = /send|pay|deposit|transfer/.test(t);
  if (asksMoney && !named) flags.push('Asks for money but names no firm on the sample register. Check the SEC\'s registration list before paying anyone.');
  const unique = [...new Set(flags)];
  return { level: unique.length >= 2 ? 'high' : unique.length === 1 ? 'caution' : 'clear', flags: unique, named };
}

export const naira = (n) => '₦' + Math.round(n).toLocaleString('en-NG');
