// Talentbridge — Sample 17 "Editorial". Monochrome luxury-magazine direction: bone + ink, Bodoni Moda, the sunrise film
// seen through giant TALENTBRIDGE type that you scroll into, a sideways company gallery, expanding principle panels,
// a practice index with a sticky picture, and cities that swap in their own films. Copy = talentbridge.co verbatim
// (data shared with Sample 16). No numbering, no procedural 3D. Run: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const V = 5;
const I = n => `/assets/img/${n}.jpg`;
const VID = n => `/assets/vid/${n}.mp4`;
const amp = s => String(s).replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const attr = s => amp(s).replace(/"/g, '&quot;');
const AR = '<i class="ar" aria-hidden="true">↗</i>';
const MAIL = 'hello@talentbridge.co';

/* ======================= DATA (talentbridge.co, verbatim) ======================= */
const COMPANIES = [
  { slug: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', loc: 'Global Operations', site: 'https://biltflow.com/', img: '/assets/co/biltflow/plate-development.webp',
    head: 'The AI operating system for construction.',
    desc: 'The AI operating system for construction — BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow, from site discovery to project closeout.',
    body: ['BiltFlow OS™ is designed to unify the fragmented construction industry. By connecting every team, document, estimate, and supplier into a single intelligent agentic workflow, we bring unprecedented transparency and control to complex projects.', 'Operating globally, Biltflow provides commercial intelligence, data modeling, and operational oversight, orchestrating everything from site discovery to project closeout.'],
    chips: ['BiltFlow OS™', 'Agentic workflow', 'Commercial intelligence', 'Data modeling', 'Operational oversight'],
    stack: ['biltflow/plate-development.webp', 'biltflow/plate-commercial.webp', 'biltflow/class-highdensity-v2-1200.webp'] },
  { slug: 'replaice-technologies', name: 'Replaice Technologies', short: 'Replaice', cat: 'Technology and Engineering', loc: 'Bangalore', site: 'https://replaice.ai/', img: '/assets/co/replaice/biltflow-vault.webp',
    head: 'Autonomous AI agents for enterprise growth.',
    desc: 'Autonomous AI Agents for enterprise growth — agentic CRM/ERP/HRMS/DMS systems, enterprise RAG (eRAG), AI Agent Workspace, LLM gateway.',
    body: ['Replaice Technologies delivers enterprise-grade autonomous systems. Our suite includes agentic CRM, ERP, HRMS, and DMS solutions powered by enterprise RAG (eRAG) infrastructure.', 'Headquartered operationally in Bangalore with governance from Singapore, Replaice provides the AI Agent Workspace and LLM gateways that secure and scale institutional AI deployment, fully compliant with international and MAS Technology Risk Management frameworks.'],
    chips: ['Agentic CRM', 'ERP', 'HRMS', 'DMS', 'eRAG', 'AI Agent Workspace', 'LLM gateway'],
    stack: ['replaice/biltflow-vault.webp', 'replaice/biltflow-feasibility.webp', 'replaice/biltflow-pulse.webp'] },
  { slug: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', loc: 'Global Operations', site: 'https://huntjobs.ai/', img: '/assets/co/huntjobs/hero-mobile.webp',
    head: 'AI-powered talent matching at scale.',
    desc: 'Your next opportunity, delivered in a heartbeat. An AI-powered jobs marketplace matching professionals with employers globally. Mobile apps available on the App Store and Google Play; used by candidates hired at major global companies.',
    body: ['HuntJobs is a sophisticated talent marketplace leveraging AI to match top-tier professionals with employers globally. Delivering candidates in a heartbeat, the platform significantly reduces time-to-hire while improving retention outcomes.', 'Available on the App Store and Google Play, HuntJobs is utilized by major global companies and is a cornerstone of our human capital infrastructure.'],
    chips: ['AI matching', 'App Store', 'Google Play', 'Global employers'],
    stack: ['huntjobs/hero-mobile.webp', '../img/global-cities.jpg'] },
  { slug: 'skyforge', name: 'Skyforge', full: 'Skyforge Humanoids and Robotics', cat: 'Humanoids · Robotics', loc: 'Singapore · Bangalore · San Francisco', locDetail: 'San Francisco', site: null, img: '/assets/co/skyforge/bg-human.jpg',
    head: 'Humanoids for industry.',
    desc: 'Humanoids for industry. Skyforge builds humanoid robotics and operational intelligence for industrial environments, operating from Singapore, Bangalore and San Francisco — orchestrated and governed from Singapore.',
    body: ['Skyforge builds humanoid robotics and advanced operational intelligence specifically designed for industrial environments. We combine robust hardware engineering with proprietary AI models to automate physical tasks safely and efficiently.', 'Operating from San Francisco and Bangalore, with strict governance and orchestration from Singapore, Skyforge represents the convergence of deep-tech talent and institutional capital.'],
    chips: ['Humanoid robotics', 'Operational intelligence', 'Proprietary AI models', 'Industrial environments'],
    stack: ['skyforge/bg-human.jpg', 'skyforge/bg-quad.jpg', 'skyforge/bg-air.jpg'] },
  { slug: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', loc: 'Global Operations', site: 'https://tribeapp.com.au/', img: '/assets/co/tribe/party-1200.webp',
    head: 'The intelligent operating system for rental living.',
    desc: 'The AI-powered operating and lifestyle platform for modern rental communities - connecting leasing, residents, property teams and neighbourhood services through one intelligent experience.',
    body: ['Tribe brings the entire rental journey into one connected platform - from property discovery and applications to leasing, payments, maintenance, amenities and everyday resident services.', 'Built around an AI-first operating model, Tribe connects residents, property teams and neighbourhood partners through intelligent workflows and a unified digital experience.', 'Residents can manage their home, access building services, book amenities, raise maintenance requests and discover nearby services from one place, while property teams gain greater automation, visibility and operational control.', 'With integrated AI assistants working across leasing, resident support and property operations, Tribe enables communities to operate more efficiently while delivering a more personalised living experience.'],
    chips: ['Leasing', 'Payments', 'Maintenance', 'Amenities', 'Resident services', 'AI assistants'],
    stack: ['tribe/party-1200.webp', 'tribe/bbq-1200.webp', 'tribe/supper-1200.webp'] }
];
const nm = c => c.short || c.name;
const PRACTICES = [
  { slug: 'investment', t: 'Investment', lead: 'Permanent Capital.', img: I('sg-arch'), p: 'We deploy our own patient capital with complete alignment and active ownership.' },
  { slug: 'venture-building', t: 'Venture Building', lead: 'Operational Depth.', img: I('pr-venture'), p: 'Our 120+ team works inside every venture — we build from within, not advise from sidelines.' },
  { slug: 'technology-engineering', t: 'Technology & Engineering', lead: 'IP at the Core.', img: I('pr-tech'), p: 'Proprietary, patent-protected technology designed to compound and define industries.' },
  { slug: 'construction-intelligence', t: 'Construction Intelligence', lead: '', img: I('pr-construction'), p: 'Advanced construction systems, commercial intelligence, data modeling, and operational control globally.' }
];
const PRACTICE_BODY = ['Our practice areas represent the convergence of capital, technology, and operating capability. We invest our own capital (Permanent Capital) and deploy our 120+ team worldwide (Operational Depth) to ensure the success of our ventures.', 'With IP at the core of our strategy, we build proprietary systems designed to compound, scaling these innovations globally from our Singapore headquarters.'];
const APPROACH = [
  ['Permanent Capital', 'We invest our own capital, ensuring complete alignment with the long-term success of our portfolio.'],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines.'],
  ['IP at the Core', 'We develop proprietary, patent-protected technology designed to compound value over time.'],
  ['Global by Design', 'Orchestrated from our Singapore headquarters, we scale our ventures across five global cities from Asia-Pacific to the Americas.']
];
const PRINCIPLES = [
  ['Permanent Capital', "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate."],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines — forming companies, developing commercial models and scaling operating infrastructure.'],
  ['IP at the Core', 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.'],
  ['Global by Design', 'We grow our core regions through autonomous products and partner with enterprises building their own AI — consistently governed from our Singapore headquarters.']
];
const NODES = [
  ['Singapore', 'APAC', 'Group HQ — capital strategy, IP management, enterprise commercial ops.'],
  ['Sydney', 'APAC', 'APAC enterprise partnerships and commercial operations.'],
  ['Bangalore', 'APAC', 'Engineering & innovation centre; Replaice home.'],
  ['London', 'UK/Europe', 'UK/Europe enterprise partnerships.'],
  ['San Francisco', 'North America', 'Deep-tech talent, North America expansion.']
];
const REGIONS = [
  ['APAC', 'Group HQ in Singapore, scaling autonomous intelligence across South East Asia, India and Australia.'],
  ['MENA', 'Enterprise AI deployments and strategic partnerships across the Gulf region.'],
  ['UK/Europe', 'Capital integration and enterprise operating infrastructure for European markets.'],
  ['North America', 'Deep-tech integration and scaling autonomous products across the Americas.']
];
// the arc: the five cities (real aerials where we have them) then the four regions
const ARC = [
  ['Singapore', 'Group HQ', I('aerial-singapore')], ['Sydney', 'Australia', I('aerial-sydney')], ['Bangalore', 'India', I('aerial-bangalore')], ['London', 'UK', null], ['San Francisco', 'USA', '/assets/co/skyforge/bg-air.jpg'],
  ['APAC', 'Operating region', null], ['MENA', 'Operating region', null], ['UK/Europe', 'Operating region', null], ['North America', 'Operating region', null]
];
const STATS = [['5', 'Portfolio companies'], ['120+', 'Team worldwide'], ['4', 'Operating regions'], ['39+', 'Patents filed']];
const BADGES = ['SOC 2 Type II', 'ISO/IEC 27001', 'ISO/IEC 42001 (AI)', 'GDPR', 'Singapore PDPA', 'MAS TRM Aligned', 'ACRA Registered'];
const VALUES = ['Conviction', 'Discipline', 'Ownership', 'Execution', 'Partnership', 'Long-term thinking'];
const POST = { slug: 'institutional-ai', t: 'Enterprise AI and Institutional Governance', d: 'How rigorous MAS and ACRA frameworks accelerate our global AI deployment.', year: '2024',
  body: ['Enterprise AI does not fail on capability. It fails on trust. Boards, regulators, and enterprise counterparties do not ask whether a system is intelligent — they ask whether it is governed. This is where Singapore gives Talentbridge a structural advantage.', 'Operating within the MAS technology risk framework and as an ACRA-registered institution, every platform we build is designed for institutional scrutiny from day one: auditable decision trails, controlled model deployment, and data governance aligned with PDPA and GDPR. Governance is not a constraint on our velocity — it is the reason enterprises deploy our systems at all.', 'As autonomous systems move from pilots to production across construction, talent, and robotics, the companies that win will be those whose intelligence is matched by their accountability. We build both, from Singapore, for the world.'] };

const NAV = [['/about/', 'About'], ['/portfolio/', 'Portfolio'], ['/practice/', 'Practice'], ['/regions/', 'Global Presence'], ['/insights/', 'Insights'], ['/careers/', 'Careers']];
const GROUPS = [
  [['/about/', 'Overview'], ['/about/vision-values/', 'Vision & Values'], ['/about/approach/', 'Approach'], ['/about/why-singapore/', 'Why Singapore'], ['/about/recognition/', 'Recognition']],
  [['/portfolio/', 'All companies'], ...COMPANIES.map(c => [`/portfolio/${c.slug}/`, nm(c)])],
  [['/practice/', 'Overview'], ...PRACTICES.map(p => [`/practice/${p.slug}/`, p.t])],
];

const MARK = `<svg viewBox="0 0 520 490" aria-hidden="true"><g transform="translate(0,490) scale(0.1,-0.1)"><path d="M2175 4409 c-16 -12 -115 -74 -220 -138 l-190 -118 -3 -1032 -2 -1031 -238 -1 c-130 -1 -304 -3 -387 -5 -82 -1 -162 0 -177 3 l-28 5 0 759 c0 418 -2 759 -4 759 -2 0 -62 -37 -133 -82 -71 -46 -165 -105 -211 -133 l-82 -50 0 -1321 0 -1321 217 -134 c119 -74 221 -135 225 -137 4 -2 9 302 10 675 l3 678 403 3 402 2 0 -347 c0 -192 3 -594 7 -895 l6 -548 217 0 217 0 6 422 c10 581 9 4008 0 4007 -5 0 -21 -9 -38 -20z"/><path d="M2612 2081 c1 -5 75 -72 162 -150 l159 -141 261 -2 c144 -1 329 -3 411 -3 83 -1 151 -4 153 -8 1 -4 2 -157 2 -339 l-1 -333 -237 -139 c-493 -290 -1207 -720 -1214 -730 -4 -6 -8 -62 -8 -123 l0 -113 264 0 264 0 358 218 c198 120 445 271 549 336 105 65 237 148 295 183 58 35 108 67 112 71 4 4 8 293 9 642 l2 635 -772 3 c-446 1 -771 -2 -769 -7z"/><path class="mk-acc" d="M2584 4256 c-55 -37 -64 -55 -64 -127 0 -53 21 -85 75 -119 30 -18 44 -21 88 -15 28 4 63 13 77 20 30 16 61 51 53 59 -30 30 243 -39 392 -99 702 -281 1214 -882 1374 -1610 58 -264 67 -638 22 -890 -104 -583 -417 -1089 -897 -1452 -16 -12 -24 -22 -18 -22 18 -1 154 106 261 205 382 354 627 834 699 1364 30 224 14 559 -37 800 -122 567 -497 1106 -1004 1444 -184 122 -411 226 -627 286 -134 37 -167 48 -152 49 14 1 2 64 -16 86 -15 19 -113 55 -148 55 -15 0 -50 -15 -78 -34z"/></g></svg>`;
const LOGO = `<span class="lg-m">${MARK}</span><span class="lg-w">talentbridge</span>`;

/* ======================= PARTIALS ======================= */
const sky = (extra = '') => `<div class="sky ${extra}" aria-hidden="true"><i class="sky__glow"></i><i class="sky__line"></i><i class="grain"></i></div>`;
const lines = arr => arr.filter(Boolean).map(t => `<span class="ln"><span>${t}</span></span>`).join('');
const paras = l => l.map(p => `<p>${amp(p)}</p>`).join('');
const btn = (href, label, { tone = 'ink', ext = false } = {}) => `<a class="btn btn--${tone}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''} data-mag>${amp(label)} ${AR}</a>`;
const lnk = (href, label) => `<a class="lnk" href="${href}">${amp(label)} ${AR}</a>`;
const kick = t => `<span class="mono k rv">${amp(t)}</span>`;
const img = (src, alt = '', lazy = true) => `<img src="${src}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const stats = () => `<div class="nums" data-nums aria-label="Talentbridge in numbers">${STATS.map(([n, l], i) => `<div class="num" data-speed="${[0.06, -0.04, 0.09, -0.02][i]}"><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;
const plist = (L = PRINCIPLES) => `<ol class="plist">${L.map(([t, p]) => `<li class="rv"><h3>${t}</h3><p>${amp(p)}</p></li>`).join('')}</ol>`;
const nodes = (list = NODES) => `<ul class="nodes">${list.map(([n, r, d]) => `<li class="rv"><span class="mono">${amp(r)}</span><b>${n}</b><p>${amp(d)}</p></li>`).join('')}</ul>`;
const regions = () => `<ul class="nodes nodes--4">${REGIONS.map(([t, p]) => `<li class="rv"><b>${amp(t)}</b><p>${p}</p></li>`).join('')}</ul>`;
const badges = () => `<ul class="badges rv">${BADGES.map(b => `<li>${b}</li>`).join('')}</ul>`;
const chips = l => `<ul class="chips rv">${l.map(x => `<li>${amp(x)}</li>`).join('')}</ul>`;
const rows = list => `<div class="rows">${list.map(c => `<a class="row rv" href="/portfolio/${c.slug}/"><span class="row__n mono">${amp(c.cat)}</span><b>${amp(c.full || c.name)}</b><span class="row__d">${amp(c.head)}</span>${AR}</a>`).join('')}</div>`;
const llist = l => `<div class="rows">${l.map(([h, t, d]) => `<a class="row rv" href="${h}"><span class="row__n mono">Explore</span><b>${amp(t)}</b><span class="row__d">${amp(d)}</span>${AR}</a>`).join('')}</div>`;
const next = (href, label, k = 'Next') => `<a class="next rv" href="${href}"><span class="mono">${amp(k)}</span><b>${amp(label)} ${AR}</b></a>`;
const POS = [[['8%', '8%', '84%']], [['2%', '4%', '72%'], ['30%', '40%', '68%']], [['0%', '2%', '66%'], ['32%', '22%', '62%'], ['14%', '50%', '60%']]];
const stack = (srcs, alt) => `<div class="dstack rv" role="img" aria-label="${attr(alt)}">${srcs.map((u, i) => { const [x, y, w] = POS[srcs.length - 1][i]; return `<img src="${u}" alt="" loading="lazy" style="--x:${x};--y:${y};--w:${w};--d:${i}">`; }).join('')}</div>`;
const sec = (inner, cls = '') => `<section class="sec${cls ? ' ' + cls : ''}"><div class="wrap">\n${inner}\n</div></section>`;

/* ======================= CHROME (Editorial) ======================= */
const header = path => `<header class="ui" data-ui>
  <a class="ui__logo" href="/" aria-label="Talentbridge — home">${LOGO}</a>
  <nav class="ui__nav" aria-label="Primary">${NAV.map(([h, t]) => `<a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ''}>${amp(t)}</a>`).join('')}</nav>
  <div class="ui__r">
    <a class="ui__cta" href="/contact/">Contact</a>
    <button class="menu" data-menu aria-expanded="false" aria-controls="menu"><span>Menu</span><i aria-hidden="true"></i></button>
  </div>
</header>
<div class="mnu" id="menu" aria-hidden="true">
  <nav class="mnu__nav" aria-label="Menu"><a href="/">Home</a>${NAV.map(([h, t]) => `<a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ''}>${amp(t)}</a>`).join('')}<a href="/contact/">Contact</a></nav>
  <div class="mnu__foot mono"><a href="mailto:${MAIL}">${MAIL}</a><span>Level 8, 2 Venture Drive, Singapore 608526</span></div>
</div>`;

const subnav = path => {
  const g = GROUPS.find(l => l.some(([h]) => h === path));
  if (!g) return '';
  return `<nav class="subnav" aria-label="In this section"><div class="wrap">${g.map(([h, l]) => `<a href="${h}"${h === path ? ' class="on" aria-current="page"' : ''}>${amp(l)}</a>`).join('')}</div></nav>`;
};

const footer = () => `<footer class="ft">
  <div class="ft__in">
    <div class="ft__top">
      <p class="ft__tag">Singapore's Global Technology Holding Group. <em>Building companies for an autonomous world.</em></p>
      <form class="news" id="news"><label for="newsEmail" class="mono">Subscribe to our newsletter</label><div><input id="newsEmail" type="email" placeholder="Email address" required autocomplete="email"><button type="submit">Submit</button></div></form>
    </div>
    <div class="ft__cols">
      <div><h4 class="mono">Talentbridge</h4><address>Level 8, 2 Venture Drive<br>Singapore 608526</address><a href="mailto:${MAIL}">${MAIL}</a><a href="/contact/">Contact</a></div>
      <div><h4 class="mono">About</h4><a href="/about/">About Us</a><a href="/about/vision-values/">Vision &amp; Values</a><a href="/about/approach/">Approach</a><a href="/about/why-singapore/">Why Singapore</a><a href="/about/recognition/">Recognition</a></div>
      <div><h4 class="mono">Portfolio</h4>${COMPANIES.map(c => `<a href="/portfolio/${c.slug}/">${c.name}</a>`).join('')}</div>
      <div><h4 class="mono">Practice</h4>${PRACTICES.map(p => `<a href="/practice/${p.slug}/">${amp(p.t)}</a>`).join('')}</div>
      <div><h4 class="mono">Explore</h4><a href="/regions/">Global Presence</a><a href="/insights/">Insights</a><a href="/careers/">Careers</a></div>
    </div>
    <p class="ft__word" aria-hidden="true">Talentbridge</p>
    <div class="ft__base mono"><span>© 2026 Talentbridge PTE Ltd. All rights reserved.</span><span><a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms &amp; Conditions</a></span></div>
  </div>
</footer>`;

const layout = ({ path, title, desc, body, home = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${home ? 'Talentbridge — Building companies for an autonomous world' : `${amp(title)} — Talentbridge`}</title>
<meta name="description" content="${attr(desc)}">
<meta name="theme-color" content="#F2EFE9">
<meta property="og:title" content="${attr(home ? 'Talentbridge' : title + ' — Talentbridge')}">
<meta property="og:description" content="${attr(desc)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23111'/%3E%3Crect x='12' y='12' width='16' height='16' fill='%23F2EFE9' transform='rotate(45 20 20)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Hanken+Grotesk:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/styles.css?v=${V}">
<script>document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('ready')},2600)</script>
</head>
<body class="${home ? 'is-home' : 'pg'}">
<a class="skip" href="#main">Skip to content</a>
<div class="curtain" aria-hidden="true"><span class="lg-m">${MARK}</span></div>
<i class="prog" data-prog aria-hidden="true"></i>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<div class="cur" aria-hidden="true"><i class="cur__ring"><span class="mono">View</span></i></div>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/assets/script.js?v=${V}" defer></script>
</body>
</html>
`;

/* inner-page header: bone page, crumbs, giant Bodoni title, lead; real imagery to the right */
const phead = ({ crumbs, title, lead, media = '', path }) => `
<section class="phead${media ? ' phead--m' : ''}">
  <div class="phead__in">
    <span class="mono phead__k"><a href="/">Talentbridge</a>${crumbs.map(([t, h]) => ` / ${h ? `<a href="${h}">${amp(t)}</a>` : amp(t)}`).join('')}</span>
    <h1 class="split">${lines(title)}</h1>
    ${lead ? `<p class="phead__p rv">${amp(lead)}</p>` : ''}
  </div>
  ${media ? `<div class="phead__media">${media}</div>` : ''}
</section>
${subnav(path)}`;

const band = (title, buttons) => `
<section class="band">
  <div class="band__in">
    <span class="mono rv">Work with us</span>
    <h2 class="split">${lines(title)}</h2>
    <div class="band__btns rv">${buttons}</div>
  </div>
</section>`;

/* ======================= HOME ======================= */
const CITYMEDIA = { Singapore: { vid: VID('singapore'), img: I('aerial-singapore') }, Sydney: { vid: VID('sydney'), img: I('aerial-sydney') }, Bangalore: { vid: VID('bangalore'), img: I('aerial-bangalore') }, London: null, 'San Francisco': { img: '/assets/co/skyforge/bg-air.jpg' } };
const PIMG = [I('sg-arch'), I('pr-venture'), I('pr-tech'), I('global-cities')];

const home = layout({ path: '/', home: true, title: 'Home', desc: "Singapore's Global Technology Holding Group. Capital, technology and operating capability under one house — building companies for an autonomous world.", body: `
<section class="zoom" data-zoom aria-label="Talentbridge">
  <div class="zoom__stage">
    <video class="zoom__film" muted playsinline loop autoplay preload="auto" poster="${I('hero-poster')}"><source src="/assets/vid/hero-sunrise.mp4" type="video/mp4"></video>
    <div class="zoom__shade" aria-hidden="true"></div>
    <canvas class="zoom__mask" data-mask aria-hidden="true"></canvas>
    <div class="zoom__top"><span class="mono">Singapore · Global technology holding group</span><span class="mono">A Singapore institution. Built for the world.</span></div>
    <div class="zoom__end">
      <h1 class="zoom__h"><span>Building companies</span> <em>for an autonomous world</em></h1>
      <div class="btns">${btn('/portfolio/', 'Explore our portfolio', { tone: 'bone' })}${btn('/contact/', 'Start a conversation', { tone: 'ghost' })}</div>
    </div>
    <span class="zoom__hint mono" aria-hidden="true">Scroll</span>
  </div>
</section>

<section class="who">
  <div class="wrap">
    <span class="mono rv">Who we are</span>
    <p class="who__big split">${lines(["Singapore's Global Technology Holding Group.", 'We build the companies that <em>define industries.</em>'])}</p>
    <div class="who__grid">
      <p class="rv">We invest our own capital, operate from within, and hold proprietary IP designed to compound.</p>
      <div class="rv">${lnk('/about/', 'About Talentbridge')}</div>
    </div>
    <dl class="figs">${STATS.map(([n, l]) => `<div class="rv"><dt class="mono">${l}</dt><dd>${n}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="gal" data-gal aria-label="Operating Companies">
  <div class="gal__stage">
    <div class="gal__track" data-track>
      <div class="gal__head">
        <span class="mono">Portfolio &amp; divisions</span>
        <h2>Operating <em>Companies</em></h2>
        <p>Our portfolio comprises technology, construction intelligence, talent, robotics and property-related platforms operating globally.</p>
        ${lnk('/portfolio/', 'All companies')}
      </div>
      ${COMPANIES.map(c => `<a class="gp" href="/portfolio/${c.slug}/" data-cur>
        <figure>${img(c.img, '')}</figure>
        <div class="gp__tx"><span class="mono">${amp(c.cat)}</span><h3>${amp(c.full || c.name)}</h3><p>${amp(c.head)}</p></div>
      </a>`).join('')}
    </div>
    <div class="gal__bar" aria-hidden="true"><i data-gbar></i></div>
  </div>
</section>

<section class="exp" data-exp aria-label="How we operate">
  <div class="exp__stage">
    <div class="exp__head"><span class="mono">How we operate</span><h2>Four principles behind <em>every company we build.</em></h2></div>
    <div class="exp__row">${PRINCIPLES.map(([t, p], i) => `<article class="ep${i ? '' : ' on'}"><img src="${PIMG[i]}" alt="" loading="lazy"><div class="ep__tx"><h3>${t.replace(/ (\S+)$/, ' <em>$1</em>')}</h3><p>${amp(p)}</p></div></article>`).join('')}</div>
  </div>
</section>

<section class="heart" aria-label="The Heart">
  <div class="heart__media" aria-hidden="true"><video muted playsinline loop autoplay preload="none" poster="${I('sg-night')}" data-lazyvid><source src="${VID('singapore')}" type="video/mp4"></video></div>
  <div class="heart__shade" aria-hidden="true"></div>
  <div class="wrap heart__in">
    <div>
      <span class="mono rv">Operations</span>
      <h2 class="split">${lines(['The <em>Heart.</em>'])}</h2>
      <p class="heart__lead rv">Orchestrated from Singapore. Scaling globally across APAC, MENA, UK/Europe and North America.</p>
    </div>
    <div>
      <p class="rv">Our portfolio operates synchronously through a unified agentic framework. We partner with large enterprises across our key regions to build and deploy autonomous AI solutions, optimizing infrastructure and driving regional growth, all governed from our central HQ.</p>
      <dl class="heart__sys rv"><div><dt class="mono">Tasks today</dt><dd data-tick="140283" data-step="5">140,283</dd></div><div><dt class="mono">Messages exchanged</dt><dd data-tick="892105" data-step="15">892,105</dd></div></dl>
    </div>
  </div>
</section>

<section class="hov" data-hov>
  <div class="wrap">
    <div class="hov__head"><span class="mono rv">Practice</span><h2 class="split">${lines(['How we <em>build</em>'])}</h2><p class="rv">Strategic operating capabilities across four key practices.</p></div>
    <div class="hov__grid">
      <ul class="hov__list">${PRACTICES.map((p, i) => `<li class="rv"><a href="/practice/${p.slug}/" data-i="${i}"${i ? '' : ' class="on"'}><figure class="hov__inline">${img(p.img, '')}</figure><span class="mono">${amp(p.t)}</span><b>${amp(p.lead || p.t)}</b><span class="hov__p">${amp(p.p)}</span></a></li>`).join('')}</ul>
      <div class="hov__pic" aria-hidden="true">${PRACTICES.map((p, i) => `<figure${i ? '' : ' class="on"'}>${img(p.img, '')}</figure>`).join('')}</div>
    </div>
  </div>
</section>

<section class="cities" data-cities aria-label="Global presence">
  <div class="cities__media" aria-hidden="true">${NODES.map(([n], i) => { const m = CITYMEDIA[n]; return `<div class="cm${i ? '' : ' on'}">${m ? (m.vid ? `<video muted playsinline loop preload="none" poster="${m.img}"><source src="${m.vid}" type="video/mp4"></video>` : img(m.img, '')) : ''}</div>`; }).join('')}</div>
  <div class="cities__shade" aria-hidden="true"></div>
  <div class="wrap cities__in">
    <div class="cities__head"><span class="mono rv">Global presence</span><h2 class="split">${lines(['Governed from <em>Singapore</em>'])}</h2><p class="rv">Our presence across APAC, MENA, UK/Europe, and North America enables deep integration with regional enterprises.</p></div>
    <ul class="cities__list">${NODES.map(([n, r, d], i) => `<li><button type="button" data-i="${i}"${i ? '' : ' class="on"'} aria-pressed="${i ? 'false' : 'true'}"><b>${n}</b><span class="mono">${amp(r)}</span></button><p>${amp(d)}</p></li>`).join('')}</ul>
    <p class="cities__rg mono rv">${REGIONS.map(([t]) => amp(t)).join(' · ')}</p>
  </div>
</section>

<section class="trust">
  <div class="wrap trust__in">
    <div><span class="mono rv">Governance</span><h2 class="split">${lines(['Enterprise-grade', 'Security &amp; <em>Governance</em>'])}</h2></div>
    <div><p class="lead rv">Rigorous security and institutional governance are the foundations for our global enterprise AI deployment.</p><ul class="trust__list rv">${BADGES.map(b => `<li>${b}</li>`).join('')}</ul></div>
  </div>
  <div class="wrap">
    <a class="feat rv" href="/insights/${POST.slug}/" data-cur>
      <figure>${img(I('aerial-sydney'))}</figure>
      <div><span class="mono">Insights · Articles · ${POST.year}</span><h3>${POST.t}</h3><p>${POST.d}</p><span class="lnk">Read article ${AR}</span></div>
    </a>
  </div>
</section>

<section class="close" id="contact">
  <div class="wrap">
    <span class="mono rv">Contact</span>
    <h2 class="split">${lines(['Let’s build', '<em>what comes next.</em>'])}</h2>
    <div class="close__row">
      <p class="rv">For investment opportunities, strategic partnerships and portfolio enquiries, speak with Talentbridge. Governed from Singapore.</p>
      <div class="btns rv">${btn('/contact/', 'Start a conversation', { tone: 'bone' })}${btn(`mailto:${MAIL}`, 'Email us', { tone: 'ghost' })}</div>
    </div>
  </div>
</section>` });

/* ======================= SUB PAGES ======================= */
const pages = { '/': home };
const page = (path, title, desc, body) => { pages[path] = layout({ path, title, desc, body: body.join('\n') }); };
const ST = l => stack(l.map(x => x.startsWith('/') ? x : '/assets/co/' + x), 'Talentbridge — real imagery');

page('/about/', 'About', "Singapore's Global Technology Holding Group. We build the companies that define industries.", [
  phead({ path: '/about/', crumbs: [['About']], title: ['We build the companies', '<em>that define industries.</em>'], lead: 'A Singapore institution. Built for the world.', media: ST([I('aerial-singapore'), I('global-cities'), I('aerial-sydney')]) }),
  sec(`${kick('Who we are')}<h2 class="split">${lines(["Singapore's global", '<em>technology holding group.</em>'])}</h2>
  <p class="lead rv">Singapore's Global Technology Holding Group. We build the companies that define industries. We invest our own capital, operate from within, and hold proprietary IP designed to compound.</p>`),
  stats(),
  sec(`${kick('How we operate')}<h2 class="split">${lines(['Four principles behind', '<em>every company we build.</em>'])}</h2>${plist()}`, 'sec--white'),
  sec(`<div class="two"><div>${kick('Why Singapore')}<blockquote class="quote rv">“Singapore is not where we happen to be. <em>It is the strategic foundation everything we build is designed around.</em>”</blockquote>
    <p class="lead rv">Institutional IP framework. World-class governance. The gateway connecting enterprise partners across Sydney, Bangalore, London and San Francisco.</p><div class="rv">${lnk('/about/why-singapore/', 'Read more')}</div></div>
    <figure class="ph rv">${img(I('sg-arch'), 'Singapore architecture')}</figure></div>`, 'sec--ink'),
  sec(`${kick('Group HQ · Singapore')}${regions()}`),
  sec(`${kick('Explore')}<h2 class="split">${lines(['More about', '<em>Talentbridge.</em>'])}</h2>${llist([['/about/vision-values/', 'Vision & Values', 'Operating principles that guide our venture building.'], ['/about/approach/', 'Our Approach', 'Permanent capital, operational depth, IP at the core.'], ['/about/why-singapore/', 'Why Singapore', 'Singapore as the strategic foundation for everything we build.'], ['/about/recognition/', 'Recognition', 'Institutional validation across our operating regions.']])}`, 'sec--white'),
  sec(`<div class="two"><div>${kick('Governance')}<h2 class="split">${lines(['Enterprise-grade', 'Security &amp; <em>Governance</em>'])}</h2></div><div><p class="lead rv">Rigorous security and institutional governance are the foundations for our global enterprise AI deployment.</p>${badges()}</div></div>`),
  band(['Let’s build', '<em>together.</em>'], btn('/contact/', 'Contact Talentbridge', { tone: 'acc' }))
]);

page('/about/vision-values/', 'Vision & Values', 'Operating principles that guide our venture building.', [
  phead({ path: '/about/vision-values/', crumbs: [['About', '/about/'], ['Vision & Values']], title: ['Vision &amp;', '<em>Values</em>'], lead: 'Operating principles that guide our venture building.' }),
  sec(`<p class="lead lead--xl rv">Talentbridge is built on a foundation of Conviction, Discipline, Ownership, Execution, Partnership, and Long-term thinking. We do not dabble. We dominate.</p>
  <ul class="values">${VALUES.map(v => `<li class="rv">${v}</li>`).join('')}</ul>
  <div class="prose rv"><p>Our conviction is backed by our own capital, ensuring complete alignment with the ventures we build. We execute with precision, leveraging our 120+ team of operators who work from within, driving growth rather than advising from the sidelines.</p></div>
  ${next('/about/approach/', 'Our Approach')}`)
]);

page('/about/approach/', 'Our Approach', "Permanent capital, operational depth, IP at the core. We don't dabble. We dominate.", [
  phead({ path: '/about/approach/', crumbs: [['About', '/about/'], ['Our Approach']], title: ['Our', '<em>Approach</em>'], lead: 'We don’t dabble. We dominate.' }),
  sec(`${plist(APPROACH)}${next('/about/why-singapore/', 'Why Singapore')}`)
]);

page('/about/why-singapore/', 'Why Singapore', 'Singapore as the strategic foundation for everything we build.', [
  `<section class="film">
  <video muted playsinline loop autoplay preload="auto" poster="${I('aerial-singapore')}"><source src="${VID('singapore')}" type="video/mp4"></video>
  <div class="film__shade" aria-hidden="true"></div>
  <div class="film__in">
    <span class="mono phead__k"><a href="/">Talentbridge</a> / <a href="/about/">About</a> / Why Singapore</span>
    <h1 class="film__q split">${lines(['“Singapore is not where we happen to be.', '<em>It is the strategic foundation everything we build is designed around.”</em>'])}</h1>
    <p class="rv">Institutional IP framework. World-class governance. The gateway connecting enterprise partners across Sydney, Bangalore, London and San Francisco.</p>
  </div>
</section>
${subnav('/about/why-singapore/')}`,
  sec(`<div class="prose prose--lg rv">${paras(['Singapore provides the institutional IP framework, world-class governance, and stability required to build enduring global enterprises. Operating within the robust MAS framework and registered with ACRA, we leverage Singapore as the ultimate gateway to global capital.', 'From this strategic foundation, we seamlessly connect enterprise partners across APAC, MENA, UK/Europe and North America with our operational centers in Sydney, Bangalore, London and San Francisco.'])}</div>`),
  sec(`${kick('Strategic Nodes')}${nodes()}${next('/about/recognition/', 'Recognition')}`, 'sec--white')
]);

page('/about/recognition/', 'Recognition', 'Institutional validation across our operating regions.', [
  phead({ path: '/about/recognition/', crumbs: [['About', '/about/'], ['Recognition']], title: ['Recognition'], lead: 'Institutional validation.' }),
  sec(`<div class="prose prose--lg rv">${paras(['As a Singapore-headquartered institution, our commitment to excellence, governance, and technological innovation is continuously recognized across our operating regions.', 'Our portfolio companies frequently achieve industry accolades for advancements in enterprise AI, construction intelligence, and robotics, reflecting our core strategy of building proprietary, patent-protected IP.'])}</div>${next('/portfolio/', 'Portfolio')}`)
]);

const SECTORS = [...new Set(COMPANIES.map(c => c.cat))];
page('/portfolio/', 'Portfolio', 'Companies built for long-term relevance — technology, construction intelligence, talent, robotics and property platforms.', [
  phead({ path: '/portfolio/', crumbs: [['Portfolio']], title: ['Companies built for', '<em>long-term relevance.</em>'], lead: 'Our portfolio comprises technology, construction intelligence, talent, robotics and property-related platforms operating globally.' }),
  sec(`<div class="filter rv" role="group" aria-label="Filter by sector"><button class="on" data-sector="all">All Divisions</button>${SECTORS.map(x => `<button data-sector="${attr(x)}">${amp(x)}</button>`).join('')}</div>
  <div class="pcards">${COMPANIES.map(c => `<article class="pcard rv" data-sector="${attr(c.cat)}">
    <a class="pcard__img" href="/portfolio/${c.slug}/" tabindex="-1" aria-hidden="true" data-cur>${img(c.img)}</a>
    <div class="pcard__tx"><span class="mono">${amp(c.cat)}</span><h3>${amp(c.full || c.name)}</h3><p>${amp(c.desc)}</p>
      <dl><div><dt class="mono">Location</dt><dd>${amp(c.loc)}</dd></div><div><dt class="mono">Governance</dt><dd>Singapore HQ</dd></div></dl>
      <div class="btns">${btn(`/portfolio/${c.slug}/`, 'View details')}${c.site ? btn(c.site, 'Visit website', { tone: 'line', ext: true }) : ''}</div></div>
  </article>`).join('')}</div>
  ${next('/practice/', 'How we build')}`)
]);

COMPANIES.forEach((c, i) => {
  const nx = COMPANIES[(i + 1) % COMPANIES.length];
  page(`/portfolio/${c.slug}/`, c.full || c.name, c.desc, [
    phead({ path: `/portfolio/${c.slug}/`, crumbs: [['Portfolio', '/portfolio/'], [nm(c)]], title: (c.full ? ['Skyforge', '<em>Humanoids and Robotics</em>'] : [amp(c.name)]), lead: c.desc, media: ST(c.stack.map(x => x.startsWith('../') ? '/assets/' + x.slice(3) : x)) }),
    sec(`<div class="two"><div>${kick(c.cat)}<h2 class="split">${lines([amp(c.head)])}</h2>
      <dl class="meta rv"><div><dt class="mono">Location</dt><dd>${amp(c.locDetail || c.loc)}</dd></div><div><dt class="mono">Governance</dt><dd>Singapore HQ</dd></div></dl>
      ${c.site ? `<div class="rv">${btn(c.site, 'Visit ' + c.name, { ext: true })}</div>` : ''}</div>
      <div><div class="prose rv">${paras(c.body)}</div>${chips(c.chips)}</div></div>`),
    sec(`${kick('Also in the portfolio')}${rows(COMPANIES.filter(o => o !== c))}${next(`/portfolio/${nx.slug}/`, nm(nx), 'Next company')}`, 'sec--white')
  ]);
});

page('/practice/', 'Practice', 'How we build — strategic operating capabilities across four key practices.', [
  phead({ path: '/practice/', crumbs: [['Practice']], title: ['How we', '<em>build</em>'], lead: 'Strategic operating capabilities across four key practices.' }),
  `<section class="build build--pg"><div class="build__list">${PRACTICES.map(p => `<a class="bitem rv" href="/practice/${p.slug}/" data-cur><figure>${img(p.img, p.t)}</figure><div><span class="mono">${amp(p.t)}</span><h3>${amp(p.lead || p.t)}</h3><p>${amp(p.p)}</p></div></a>`).join('')}</div></section>`,
  sec(`${next('/regions/', 'Global Presence')}`)
]);

PRACTICES.forEach((p, i) => {
  const nx = PRACTICES[(i + 1) % PRACTICES.length];
  page(`/practice/${p.slug}/`, p.t, `${p.t} — ${p.lead} ${p.p}`, [
    phead({ path: `/practice/${p.slug}/`, crumbs: [['Practice', '/practice/'], [p.t]], title: p.t.includes('&') ? p.t.split(' & ').map((x, j) => j ? `&amp; <em>${x}</em>` : x) : [p.t.replace(/ (\S+)$/, ' <em>$1</em>')], lead: 'Deep operational and capital deployment.', media: ST([p.img, I(['aerial-singapore', 'global-cities', 'sg-night', 'aerial-bangalore'][i])]) }),
    sec(`<p class="lead lead--xl rv">${amp([p.lead, p.p].filter(Boolean).join(' '))}</p><div class="prose rv">${paras(PRACTICE_BODY)}</div>${next(`/practice/${nx.slug}/`, nx.t, 'Next practice')}`)
  ]);
});

page('/regions/', 'Global Presence', 'Governed from Singapore. Delivering autonomous intelligence to the world.', [
  phead({ path: '/regions/', crumbs: [['Global Presence']], title: ['Global', '<em>Presence</em>'], lead: 'Governed from Singapore. Delivering autonomous intelligence to the world.', media: ST([I('aerial-sydney'), I('aerial-bangalore'), '/assets/co/skyforge/bg-air.jpg']) }),
  sec(`<div class="two"><div>${kick('Enterprise partnership')}<h2 class="split">${lines(['Regional growth through', '<em>autonomous technology.</em>'])}</h2></div><div class="prose rv">${paras(['Our global footprint is defined not by capital deployment, but by enterprise partnership. We partner with large institutional clients across our key regions to build, integrate, and scale autonomous AI solutions.', 'By deploying our proprietary operating systems into these markets, we help accelerate regional growth, enabling our partners to operate with unprecedented intelligence and efficiency. Every deployment is orchestrator-led and governed from our Singapore headquarters, ensuring institutional-grade security and capability globally.'])}</div></div>`),
  sec(`${kick('Strategic Nodes')}<p class="lead rv">Our presence across APAC, MENA, UK/Europe, and North America enables deep integration with regional enterprises.</p>${nodes(NODES.filter(n => n[0] !== 'London'))}`, 'sec--white'),
  sec(`${kick('Operating regions')}${regions()}${next('/insights/', 'Insights')}`, 'sec--ink')
]);

page('/insights/', 'Insights', 'Research, updates, and market perspectives from the Talentbridge portfolio.', [
  phead({ path: '/insights/', crumbs: [['Insights']], title: ['Insights'], lead: 'Research, updates, and market perspectives from the Talentbridge portfolio.' }),
  sec(`<div class="filter rv" id="insFilters"><button class="on" data-ins="all">All Insights</button><button data-ins="articles">Articles</button><button data-ins="news">News</button></div>
  <div id="insList"><a class="icard rv" data-type="articles" href="/insights/${POST.slug}/" data-cur><figure>${img(I('sg-arch'))}</figure><div><span class="mono">Articles · ${POST.year}</span><h3>${POST.t}</h3><p>${POST.d}</p><span class="lnk">Read article ${AR}</span></div></a><p class="empty" hidden>No news published yet.</p></div>
  ${next('/contact/', 'Contact')}`)
]);
page(`/insights/${POST.slug}/`, POST.t, POST.d, [
  phead({ path: `/insights/${POST.slug}/`, crumbs: [['Insights', '/insights/'], ['Articles']], title: ['Enterprise AI and', '<em>Institutional Governance</em>'], lead: POST.d }),
  sec(`<article class="article"><span class="mono k">Articles · ${POST.year}</span><p class="lead rv">${POST.body[0]}</p>${POST.body.slice(1).map(p => `<p class="rv">${p}</p>`).join('')}</article>${next('/insights/', 'All insights', 'Back to')}`)
]);

page('/careers/', 'Careers', 'Build the companies that define industries. Join our team of 120+ operators worldwide.', [
  phead({ path: '/careers/', crumbs: [['Careers']], title: ['Careers'], lead: 'Build the companies that define industries.', media: ST([I('aerial-bangalore'), '/assets/co/skyforge/bg-human.jpg', I('aerial-sydney')]) }),
  sec(`<div class="prose prose--lg rv">${paras(['Join our team of 120+ operators worldwide. We seek individuals with extreme conviction, operational depth, and a desire to build from within.', 'Whether in engineering at our Bangalore innovation center, enterprise partnerships in Sydney or London, robotics in San Francisco, or group strategy in Singapore, a career at Talentbridge means complete alignment with the ventures you scale.'])}</div>
  <div class="rv" style="margin-top:34px">${btn(`mailto:${MAIL}?subject=Careers%20at%20Hunt%20Global`, 'Contact our talent team')}</div>`),
  sec(`${nodes()}${next('/contact/', 'Contact')}`, 'sec--white')
]);

page('/contact/', 'Contact', 'For investment opportunities, strategic partnerships and portfolio enquiries.', [
  phead({ path: '/contact/', crumbs: [['Contact']], title: ['Start a', '<em>conversation.</em>'], lead: 'For investment opportunities, strategic partnerships and portfolio enquiries.' }),
  sec(`<div class="cgrid">
    <div>
      <dl class="cinfo rv">
        <div><dt class="mono">Direct email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div>
        <div><dt class="mono">Registered office</dt><dd>Level 8, 2 Venture Drive<br>Singapore 608526</dd></div>
        <div><dt class="mono">Operating regions</dt><dd>APAC · MENA · UK/Europe</dd></div>
      </dl>
      <figure class="ph rv">${img(I('contact'))}</figure>
    </div>
    <form class="form rv" id="enquiry" novalidate>
      <div class="fgrid">
        <label class="f"><span>Full name *</span><input name="name" required autocomplete="name"></label>
        <label class="f"><span>Email address *</span><input name="email" type="email" required autocomplete="email"></label>
        <label class="f"><span>Company</span><input name="company" autocomplete="organization"></label>
        <label class="f"><span>Position</span><input name="position" autocomplete="organization-title"></label>
        <label class="f"><span>Region *</span><select name="region" required><option value="">Select a region</option><option>APAC</option><option>MENA</option><option>UK/Europe</option><option>ANZ</option><option>North America</option><option>Other</option></select></label>
        <label class="f"><span>Enquiry type *</span><select name="topic" required><option value="">Select enquiry type</option><option>Investment opportunity</option><option>Strategic partnership</option><option>Portfolio enquiry</option><option>Technology and engineering</option><option>Construction intelligence</option><option>Media</option><option>Careers</option><option>General</option></select></label>
        <label class="f f--full"><span>Message *</span><textarea name="message" rows="4" required></textarea></label>
      </div>
      <div class="form__foot"><button class="btn btn--acc" type="submit" data-mag>Send Enquiry ${AR}</button><p class="note" id="formNote" role="status">Opens your email app, addressed to ${MAIL}</p></div>
    </form>
  </div>`)
]);

page('/privacy/', 'Privacy Policy', 'Institutional data governance — Singapore PDPA and GDPR.', [
  phead({ path: '/privacy/', crumbs: [['Privacy Policy']], title: ['Privacy', '<em>Policy</em>'], lead: 'Institutional Data Governance.' }),
  sec(`<div class="prose prose--lg rv">${paras(['As an ACRA-registered Singapore institution operating globally, Talentbridge PTE Ltd adheres to the strictest international data protection standards, including the Singapore PDPA and GDPR.', 'Our commitment to enterprise-grade security means your data is managed with the same rigor we apply to our proprietary IP and capital operations.'])}</div>${next('/terms/', 'Terms & Conditions')}`)
]);
page('/terms/', 'Terms & Conditions', 'Terms of use for the Talentbridge platform and corporate resources.', [
  phead({ path: '/terms/', crumbs: [['Terms & Conditions']], title: ['Terms &amp;', '<em>Conditions</em>'], lead: 'Terms of Use.' }),
  sec(`<div class="prose prose--lg rv">${paras(['These terms govern your use of the Talentbridge platform and corporate resources. Talentbridge PTE Ltd is a Singapore-based investment holding company operating within the robust MAS framework.', 'All proprietary technology, including patents filed across our portfolio (Biltflow, Replaice, HuntJobs, Skyforge), are protected intellectual property.'])}</div>${next('/privacy/', 'Privacy Policy')}`)
]);

pages['/404/'] = layout({ path: '/404/', title: 'Not found', desc: 'Page not found.', body: phead({ path: '/404/', crumbs: [['Not found']], title: ['Page', '<em>not found.</em>'], lead: 'The page you are looking for has moved. Start from the home page or explore the portfolio.' }) + sec(`<div class="btns rv">${btn('/', 'Back home')}${btn('/portfolio/', 'Portfolio', { tone: 'line' })}</div>`) });

for (const [path, html] of Object.entries(pages)) {
  const file = path === '/' ? 'index.html' : path === '/404/' ? '404.html' : path.slice(1) + 'index.html';
  mkdirSync(dirname(file) || '.', { recursive: true });
  writeFileSync(file, html);
}
console.log('built', Object.keys(pages).length, 'pages');
