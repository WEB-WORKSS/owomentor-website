import { icon, esc, ctaBand, profileCard, matchCard, scamCard, adviserProfileCard } from '../lib.mjs';

const seg = (id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${'OwoMentor'}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: professionals, business owners, new investors and advisers',
  crumb: 'Who it\'s for',
  description: `${c.name} is for salaried professionals, small business owners and first-time investors in Nigeria who want a registered adviser, and for SEC-registered advisers who want to reach them.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>Built for people <em>starting out,</em> and the advisers who help them.</h1>
    <p class="lede">Three kinds of people looking for advice, and one kind of professional giving it. Jump to: <a class="text-link" href="#professionals">professionals</a>, <a class="text-link" href="#business-owners">business owners</a>, <a class="text-link" href="#first-time-investors">first-time investors</a>, <a class="text-link" href="#advisers">advisers</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg('professionals', 'briefcase', 'Salaried professionals',
      'People on a steady monthly salary in cities like Lagos, Abuja and Port Harcourt, often with family responsibilities and goals like a home or school fees.',
      'Money comes in every month but there\'s no plan for it. Savings sit idle or go into whatever a colleague recommends, and inflation eats into the rest.',
      'Fill in the form once, read their money profile, and book a first session with an adviser who covers their goals, at a price they can see up front.',
      'A plan built around their actual salary and goals, from someone accountable for the advice.',
      profileCard(), `<a class="arrow-link" href="/contact/?plan=user">Get early access</a>`)}
    ${seg('business-owners', 'store', 'Small business owners',
      'Traders, shop owners and founders of small companies who keep business and personal money close together.',
      'It\'s hard to tell how much the business can spare, what to keep for emergencies, and how to grow savings without starving the business. Many advisers ask for minimums they can\'t meet yet.',
      'Choose “grow my business” as a goal, and match with advisers who work with SMEs, many with no minimum for a first session.',
      'Clear separation between what the business needs and what can be saved or invested, with a registered adviser.',
      matchCard(3, { title: 'Match for a business owner' }), `<a class="arrow-link" href="/contact/?plan=user">Get early access</a>`)}
    ${seg('first-time-investors', 'seed', 'First-time investors',
      'Young professionals and graduates who want to start investing and see offers everywhere online.',
      'They can\'t easily tell a registered firm from a scheme promising impossible returns, and they don\'t know what questions to ask.',
      'Run the scam-signal check on offers they have been sent, then book a low-cost first session with a registered adviser instead.',
      'A safe first step, and a way to spot the warning signs before money changes hands.',
      scamCard(0), `<a class="arrow-link" href="/demo/#/check">Try the scam-signal check</a>`)}
    ${seg('advisers', 'badge', 'SEC-registered investment advisers',
      'Advisory firms and their registered individuals who want new clients beyond their existing networks.',
      'Everyday clients are hard to reach, and first meetings with them are often spent collecting basic information. Being mistaken for an unregistered scheme also hurts trust.',
      'List a checked profile, set a first-session price and calendar, and read each client\'s money profile before the call when the client agrees.',
      'Prepared clients who arrive through a platform where registration has been checked.',
      adviserProfileCard('A1'), `<a class="arrow-link" href="/contact/?plan=adviser">Apply to list as an adviser</a>`)}
  </div>
</section>

${ctaBand()}
`
});
