// Generates every HTML page from src/content.mjs. Run: npm run pages (runs automatically before dev/build).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, practices, pillars, homeFaqs, blogMeta, processSteps, journey } from '../src/content.mjs';
import { loadArticles } from './blog.mjs';
import { loadInstagram } from './instagram.mjs';
import { AV, SCALES, WORDMARK_GLYPHS, WORDMARK_VIEWBOX } from '../src/marks.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Blog posts from BLOG/*.md, sorted by blogMeta order (first = featured).
const articles = loadArticles(join(root, 'BLOG'), blogMeta);
// Instagram posts from BLOG/instagram-embeds.txt, in the order they appear there.
const instaPosts = loadInstagram(join(root, 'BLOG', 'instagram-embeds.txt'));
// Public address of the site. Change this when a custom domain is connected in Vercel.
const SITE_URL = 'https://aniket-verma-ten.vercel.app';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');


// Official wordmark, one <path> per letter so the name can animate letter by letter.
const wordmark = (cls = '') =>
  `<svg class="wordmark ${cls}" viewBox="${WORDMARK_VIEWBOX}" role="img" aria-label="${esc(site.firm)}">${WORDMARK_GLYPHS.map((d) => `<path class="wm-glyph" d="${d}"/>`).join('')}</svg>`;
const lockup = (cls = '') => `<span class="lockup ${cls}">${mark()}${wordmark()}</span>`;

const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="0 0 52 48" aria-hidden="true"><path class="mark-path" d="${AV}"/></svg>`;

const img = (name, alt, cls = '', eager = false) =>
  `<img class="${cls}" src="/images/${name}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const arrowUp = `<svg class="ico-arrow ico-arrow-up" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>`;
const arrow = `<svg class="ico-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const icons = {
  clarity: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="9"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/></svg>',
  innovation: '<svg viewBox="0 0 48 48"><path d="M24 5a13 13 0 0 0-7 24v6h14v-6A13 13 0 0 0 24 5z"/><path d="M18 40h12M20 44h8M24 16v10M20 22l4 4 4-4"/></svg>',
  responsiveness: '<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="17"/><path d="M24 15v11l7 5M19 4h10M24 4v5"/></svg>',
  integrity: '<svg viewBox="0 0 48 48"><path d="M24 4l17 6v12c0 11-7 18-17 22C14 40 7 33 7 22V10z"/><path d="M16 24l6 6 11-12"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
};

// ---------- Shared chrome ----------
const nav = [
  ['Home', '/'],
  ['About Us', '/about/'],
  ['Practice Areas', '/practice-areas/'],
  ['Insights', '/insights/'],
  ['Blogs', '/blogs/'],
  ['Contact', '/contact/'],
];

function header(active) {
  const links = nav
    .map(([label, href]) => {
      const cur = active === href ? ' aria-current="page"' : '';
      if (href === '/practice-areas/') {
        return `<li class="has-drop"><a href="${href}"${cur}><span class="roll" data-text="${label}">${label}</span></a>
          <div class="drop"><div class="drop-inner">${practices
            .map((p) => `<a href="/practice-areas/${p.slug}/"><span>${p.n}</span>${p.title}</a>`)
            .join('')}</div></div></li>`;
      }
      return `<li><a href="${href}"${cur}><span class="roll" data-text="${label}">${label}</span></a></li>`;
    })
    .join('');
  return `
<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand brand-stack" href="/" data-logo aria-label="${esc(site.firm)} — home">${mark()}${wordmark()}</a>
    <nav class="nav" aria-label="Primary"><ul>${links}</ul></nav>
    <a class="btn btn-gold btn-sm magnetic header-cta" href="/contact/"><span>Let's talk</span>${arrow}</a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" data-menu-toggle><span></span><span></span></button>
  </div>
</header>
<div class="mobile-menu" data-mobile-menu aria-hidden="true">
  <ul>${nav.map(([l, h], i) => `<li><a href="${h}"><small>0${i + 1}</small>${l}</a></li>`).join('')}</ul>
  <a class="btn btn-gold" href="/contact/"><span>Schedule an appointment</span>${arrow}</a>
</div>`;
}

const contactLines = () =>
  [
    site.address && `<li>${icons.pin}<span>${esc(site.address)}</span></li>`,
    !site.address && `<li>${icons.pin}<span>${site.city} · Supreme Court &amp; High Court</span></li>`,
    site.phone && `<li>${icons.phone}<a href="tel:${site.phone.replace(/\s/g, '')}">${esc(site.phone)}</a></li>`,
    site.email && `<li>${icons.mail}<a href="mailto:${site.email}">${esc(site.email)}</a></li>`,
    `<li>${icons.linkedin}<a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn profile</a></li>`,
    `<li>${icons.instagram}<a href="${site.instagram}" target="_blank" rel="noopener">Instagram profile</a></li>`,
  ]
    .filter(Boolean)
    .join('');

function footer(credit = '') {
  return `
<section class="disclaimer-band">
  <div class="container disclaimer-inner" data-reveal>
    <span class="disclaimer-ico">${icons.shield}</span>
    <p><strong>Bar Council of India Disclaimer:</strong> As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. This website is meant only to provide information about ${esc(site.name)} and the areas of practice, at the visitor's own request. By accessing it, you acknowledge that no form of solicitation, advertisement or inducement has taken place. Nothing here is legal advice, and reading it does not create an advocate–client relationship.</p>
  </div>
</section>
<footer class="site-footer" id="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand-lockup" href="/" data-logo aria-label="${esc(site.firm)} — home">${lockup()}</a>
        <p class="footer-quote">“Grounded in law. Guided by purpose.”</p>
        <p>Advocate practising criminal, cheque bounce, civil, commercial, insolvency and writ matters in ${site.city}.</p>
        <a class="btn btn-outline-light btn-sm magnetic" href="/contact/"><span>Request a callback</span>${arrow}</a>
      </div>
      <div>
        <h4>Quick links</h4>
        <ul class="footer-links">${nav.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Practice areas</h4>
        <ul class="footer-links">${practices.map((p) => `<li><a href="/practice-areas/${p.slug}/">${p.title}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Reach us</h4>
        <ul class="footer-contact">${contactLines()}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${esc(site.firm)}. All rights reserved.</span>
      <span>Information only · Not legal advice · ${site.city}</span>
    </div>
    ${credit ? `<p class="footer-credit">${credit}</p>` : ''}
  </div>
</footer>`;
}

const chrome = `
<div class="loader" data-loader aria-hidden="true">
  <div class="loader-inner">
    <svg class="loader-mark" viewBox="0 0 52 48"><path data-loader-path d="${SCALES}"/></svg>
    <div class="loader-name"><span>${wordmark()}</span></div>
    <div class="loader-count"><span data-loader-count>0</span>%</div>
  </div>
</div>
<div class="curtain" data-curtain aria-hidden="true"><div class="curtain-mark">${mark()}</div></div>
<div class="cursor" data-cursor aria-hidden="true"><span></span></div>
<div class="scroll-progress" data-progress aria-hidden="true"></div>
<div class="disclaimer-modal" data-disclaimer role="dialog" aria-modal="true" aria-labelledby="disc-title" hidden>
  <div class="disclaimer-card">
    <span class="eyebrow">Before you continue</span>
    <h2 id="disc-title">Disclaimer</h2>
    <p>The Bar Council of India does not permit advocates to solicit work or advertise. By clicking “I agree”, you confirm that:</p>
    <ul>
      <li>you are seeking information about ${esc(site.name)} of your own accord, and there has been no solicitation, advertisement or inducement;</li>
      <li>the content of this website is for information only and is not legal advice;</li>
      <li>using this website, or contacting us through it, does not create an advocate–client relationship.</li>
    </ul>
    <div class="disclaimer-actions">
      <button class="btn btn-gold" data-disclaimer-agree><span>I agree</span>${arrow}</button>
      <a class="btn btn-ghost" href="https://www.google.com">Leave site</a>
    </div>
  </div>
</div>`;

function layout({ title, description, active, body, bodyClass = '', credit = '' }) {
  return toneSections(capitaliseLegalNames(`<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#14161a">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE_URL}/images/av-robe.jpg">
<!--seo-url-->
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>(function(d,s){d.classList.add('js');try{if(!s.getItem('av-loaded'))d.classList.add('first-visit');if(s.getItem('av-transition'))d.classList.add('transitioning');}catch(e){}})(document.documentElement,sessionStorage)</script>
<script type="module" src="/src/main.js"></script>
</head>
<body class="${bodyClass}">
${chrome}
${header(active)}
<main id="main">
${body}
</main>
${footer(credit)}
</body>
</html>
`));
}

// ---------- Reusable blocks ----------
const eyebrow = (t, light = false) => `<span class="eyebrow${light ? ' eyebrow-light' : ''}">${t}</span>`;

const pageHero = ({ kicker, title, text, image, crumbs, actions = '' }) => `
<section class="page-hero" data-dark>
  <div class="page-hero-media" data-parallax-wrap>${img(image, '', 'page-hero-img', true)}</div>
  <div class="page-hero-shade"></div>
  <div class="container page-hero-inner">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal>${crumbs.map(([l, h]) => (h ? `<a href="${h}">${l}</a>` : `<span>${l}</span>`)).join('<i>/</i>')}</nav>
    ${eyebrow(kicker, true)}
    <h1 data-split>${title}</h1>
    ${text ? `<p class="lead" data-reveal>${text}</p>` : ''}
    ${actions ? `<div class="hero-actions" data-reveal>${actions}</div>` : ''}
  </div>
</section>`;

const ctaBand = (title = 'Let\'s discuss your matter', text = 'Share a short description of what you are facing. Every enquiry is read personally and treated in strict confidence.') => `
<section class="cta-band" data-dark>
  <div class="cta-watermark" aria-hidden="true">${mark()}</div>
  <div class="container cta-inner">
    <div>
      ${eyebrow('Get in touch', true)}
      <h2 data-split>${title}</h2>
      <p data-reveal>${text}</p>
    </div>
    <div class="cta-actions" data-reveal>
      <a class="btn btn-gold magnetic" href="/contact/"><span>Schedule a consultation</span>${arrow}</a>
      <a class="btn btn-outline-light" href="/practice-areas/"><span>Explore practice areas</span></a>
    </div>
  </div>
</section>`;

const faqList = (faqs) =>
  `<div class="accordion" data-accordion>${faqs
    .map(
      ([q, a]) => `
    <div class="acc-item">
      <button class="acc-head" aria-expanded="false"><span>${q}</span><i class="acc-plus" aria-hidden="true"></i></button>
      <div class="acc-body"><div class="acc-body-inner"><p>${a}</p></div></div>
    </div>`
    )
    .join('')}</div>`;

const insightCards = (list) =>
  list
    .map(
      (a) => `
  <a class="insight-card" href="/insights/${a.slug}/" data-reveal>
    <div class="insight-media img-hover">${img(a.image, '')}</div>
    <div class="insight-meta"><span>§ ${a.tags[2]}</span>${a.years ? `<span>${a.years}</span>` : ''}</div>
    <h3>${esc(a.title)}</h3>
    <p>${a.excerpt}</p>
    <span class="link-line">Read insight ${arrow}</span>
  </a>`
    )
    .join('');

const enquiryForm = () => `
<form class="enquiry" data-enquiry ${site.formEndpoint ? `action="${site.formEndpoint}" method="POST"` : ''} novalidate>
  <h3>Send an enquiry</h3>
  <p class="enquiry-note">Strictly confidential · Read personally</p>
  <div class="field-row">
    <label class="field"><input name="name" required placeholder=" " autocomplete="name"><span>Full name</span></label>
    <label class="field"><input name="phone" type="tel" required placeholder=" " autocomplete="tel"><span>Mobile number</span></label>
  </div>
  <label class="field"><input name="email" type="email" placeholder=" " autocomplete="email"><span>Email address</span></label>
  <label class="field field-select"><select name="matter" required>
    <option value="" disabled selected>Select area of practice</option>
    ${practices.map((p) => `<option>${p.title}</option>`).join('')}
    <option>Other</option>
  </select><span>Matter type</span></label>
  <label class="field"><textarea name="message" rows="4" placeholder=" "></textarea><span>Brief description</span></label>
  <label class="consent"><input type="checkbox" required> I understand that sending this enquiry does not create an advocate–client relationship.</label>
  <button class="btn btn-gold magnetic" type="submit"><span>Submit enquiry</span>${arrow}</button>
  <p class="form-status" data-form-status role="status"></p>
</form>`;

const contactSection = () => `
<section class="section contact" id="contact">
  <div class="container contact-grid">
    <div class="contact-info">
      ${eyebrow('Get in touch')}
      <h2 data-split>Let's discuss your <em>matter</em></h2>
      <p data-reveal>Whether it is an urgent bail hearing, a cheque bounce notice or a recovery that has dragged on too long, a clear first conversation is the best place to start.</p>
      <ul class="contact-list" data-reveal>${contactLines()}</ul>
      <div class="forum-chips" data-reveal>${site.forums.map((f) => `<span>${f}</span>`).join('')}</div>
    </div>
    <div data-reveal>${enquiryForm()}</div>
  </div>
</section>`;



// ---------- Section tones ----------
// Consecutive light sections alternate between ivory (tone-a) and warm beige (tone-b), so
// the start of every new section is visible. Dark sections and the gold marquee reset the run.
function toneSections(html) {
  let next = 'a';
  return html.replace(/<section class="([^"]*)"([^>]*)>/g, (tag, cls, rest) => {
    const classes = cls.split(/\s+/);
    if (/data-dark/.test(rest) || classes.includes('marquee')) {
      next = 'a';
      return tag;
    }
    if (!classes.includes('section') && !classes.includes('disclaimer-band')) return tag;
    const tone = `tone-${next}`;
    next = next === 'a' ? 'b' : 'a';
    return `<section class="${cls} ${tone}"${rest}>`;
  });
}

// ---------- Capitalised legal names ----------
// Client style: body text stays in normal sentence case, but names of practice areas, courts
// and Acts always start with capital letters (e.g. "criminal litigation" -> "Criminal Litigation").
// Add terms here as needed; longer phrases win over shorter ones.
const LEGAL_NAMES = [
  // practice areas
  'cheque bounce', 'cheque dishonour', 'criminal litigation', 'criminal law', 'criminal justice',
  'civil litigation', 'civil and miscellaneous litigation', 'civil disputes', 'commercial recovery',
  'corporate and commercial law', 'commercial law', 'insolvency and company law', 'insolvency and bankruptcy',
  'company law', 'constitutional law', 'writ and constitutional matters', 'family law', 'public law', 'municipal law',
  // courts and tribunals
  'supreme court', 'high court', 'district judiciary', 'district courts', 'district court', 'magistrate courts',
  'magistrate court', 'chief metropolitan magistrate courts', 'chief metropolitan magistrate', 'appellate tribunals',
  'appellate tribunal', 'district and sessions judges', 'senior civil judges', 'sessions court',
  // acts
  'ni act',
];
const SMALL = new Set(['and', 'of', 'the']);
const canonical = (phrase) =>
  phrase === 'ni act' ? 'NI Act' : phrase.split(' ').map((w, i) => (i && SMALL.has(w) ? w : w[0].toUpperCase() + w.slice(1))).join(' ');
const NAME_RE = new RegExp(
  String.raw`\b(` + [...LEGAL_NAMES].sort((a, b) => b.length - a.length).map((t) => t.replace(/ /g, String.raw`\s+`)).join('|') + String.raw`)\b`,
  'gi'
);
function capitaliseLegalNames(html) {
  return html.replace(/<(p|blockquote|li|td)(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (all, tag, attrs = '', inner) => {
    const out = inner
      .split(/(<[^>]+>)/)
      .map((part) => (part.startsWith('<') ? part : part.replace(NAME_RE, (m) => canonical(m.toLowerCase().replace(/\s+/g, ' ')))))
      .join('');
    return `<${tag}${attrs}>${out}</${tag}>`;
  });
}

// ---------- Pages ----------
function home() {
  const body = `
<section class="hero" data-dark>
  <div class="hero-watermark" aria-hidden="true"><svg viewBox="0 0 52 48"><path data-draw d="${SCALES}"/></svg></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="hero-kicker" data-hero-item><span class="dot"></span>Advocacy · Public Law · Disputes</p>
      <h1 class="hero-title" data-hero-title>The exercise of <em>authority.</em> The protection of <em>rights.</em></h1>
      <p class="hero-lead" data-hero-item>Our practice brings together government representation and independent litigation, addressing questions of public authority, personal liberty, civil rights and legal responsibility before the Supreme Court, the Delhi High Court and Delhi's district judiciary.</p>
      <div class="hero-actions" data-hero-item>
        <a class="hero-discover" href="/practice-areas/"><span>Discover our practice</span>${arrowUp}</a>
      </div>
    </div>
    <div class="hero-visual">
      <figure class="hero-frame">
        <div class="hero-arch" data-hero-arch>${img('supreme-court-bw', 'The Supreme Court of India, New Delhi, in black and white', 'hero-img', true)}</div>
      </figure>
      <div class="hero-seal" data-hero-seal aria-hidden="true">
        <svg viewBox="0 0 120 120"><defs><path id="seal-c" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"/></defs>
        <text><textPath href="#seal-c">ANKIT VERMA &amp; ASSOCIATES · NEW DELHI · </textPath></text></svg>
        ${mark('seal-mark')}
      </div>
    </div>
    <div class="hero-foot" data-hero-item><span>New Delhi · Supreme Court &amp; High Court</span></div>
  </div>
  <a class="scroll-cue" href="#intro" aria-label="Scroll to content"><span></span></a>
</section>

<section class="marquee" aria-label="Practice areas">
  <div class="marquee-track" data-marquee>
    ${[...practices, ...practices].map((p) => `<span>${p.title}</span><i>${mark()}</i>`).join('')}
  </div>
</section>

<section class="section intro" id="intro">
  <div class="container intro-grid">
    <div class="intro-copy">
      ${eyebrow('The practice')}
      <h2 data-split>Rigour in the courtroom. <em>Clarity</em> outside it.</h2>
      <blockquote data-reveal>“Every client deserves to understand where their matter stands, what the law allows and what happens next. Good advocacy begins with that clarity and ends with a result you can rely on.”</blockquote>
    </div>
    <div class="intro-media">
      <div class="img-reveal tall" data-img-reveal>${img('av-meeting', 'Ankit Verma in a meeting', 'img-meeting')}</div>
      <div class="badge-card" data-reveal><strong>Founding Partner</strong><span class="badge-firm">Ankit Verma &amp; Associates</span><span class="badge-note">A decade in legal practice.</span></div>
    </div>
  </div>
</section>

<section class="section pillars-section" id="services">
  <div class="container">
    <div class="section-head center">
      ${eyebrow('Practice areas')}
      <h2 data-split>The power of <em>focused</em> advocacy</h2>
      <p data-reveal>Three pillars of practice, one standard of preparation: know the record, know the law and keep the client informed at every step.</p>
    </div>
    <div class="pillars">
      ${pillars
        .map(
          (p) => `
      <article class="pillar" data-tilt data-reveal>
        <span class="pillar-n">${p.n}</span>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        <ul>${p.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        <a class="link-line" href="${p.href}">Learn more ${arrow}</a>
        <span class="pillar-glow" aria-hidden="true"></span>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section advocate" data-dark>
  <div class="container advocate-grid">
    <div class="advocate-portrait">
      <div class="img-reveal portrait-frame" data-img-reveal>${img('av-robe', 'Ankit Verma in court robes', 'img-robe')}</div>
    </div>
    <div class="advocate-copy">
      ${eyebrow('Founding partner', true)}
      <h2 data-split>The mind behind the <em>strategy</em></h2>
      <p data-reveal>Over the past decade, Ankit Verma's professional journey has encompassed both the representation of public institutions and litigation concerning the rights, liberties and obligations of individuals. His practice before the Delhi High Court and Delhi's district judiciary spans criminal justice, civil disputes, family law and the enforcement of financial obligations.</p>
      <p data-reveal>His appointments as Central Government Pleader and Senior Panel Counsel for the Union of India, alongside his professional association with the erstwhile North Delhi Municipal Corporation, have brought an institutional dimension to his litigation experience. Together, these different responsibilities inform the professional perspective upon which Ankit Verma &amp; Associates is founded.</p>
      <ul class="advocate-facts" data-reveal>
        <li><span>Union of India</span>Senior Panel Counsel</li>
        <li><span>Courts</span><abbr title="Supreme Court &amp; High Court">SC &amp; HC</abbr></li>
        <li><span>Based in</span>${site.city}</li>
      </ul>
      <a class="btn btn-outline-light magnetic" href="/about/" data-reveal><span>Read full profile</span>${arrow}</a>
    </div>
  </div>
</section>

<section class="section why">
  <div class="container why-grid">
    <div>
      ${eyebrow('Why choose us')}
      <h2 data-split>Our distinct <em>advantage</em></h2>
      <p class="muted" data-reveal>Four values guide every brief, from the first call to the final order.</p>
      <div class="why-list">
        ${[
          ['clarity', 'Clarity', 'You will always know where your matter stands, what the next date is for and what the realistic options are. Legal language is translated, never hidden behind.'],
          ['innovation', 'Innovation', 'Fresh research for every brief, including the new criminal codes, recent Supreme Court rulings and procedural strategies that fit the facts rather than a template.'],
          ['responsiveness', 'Responsiveness', 'Court deadlines do not wait, and neither should you. Notices, bail and urgent applications are treated with the urgency they demand.'],
          ['integrity', 'Integrity', 'Honest advice on strengths and risks, even when it is not what a client hopes to hear. Confidentiality is absolute.'],
        ]
          .map(
            ([k, t, d]) => `
        <div class="why-item" data-reveal>
          <span class="why-ico">${icons[k]}</span>
          <div><h3>${t}</h3><p>${d}</p></div>
        </div>`
          )
          .join('')}
      </div>
    </div>
    <div class="why-media">
      <div class="img-reveal tall" data-img-reveal>${img('constitution', 'The Constitution of India')}</div>
      <div class="why-badge" data-reveal><strong>SC</strong><span>Supreme Court &amp; High Court</span></div>
    </div>
  </div>
</section>

<section class="section about-band" id="about-us">
  <div class="container about-grid">
    <div class="about-media">
      <div class="img-reveal" data-img-reveal>${img('av-office', 'Ankit Verma at his chamber desk', 'img-office')}</div>
    </div>
    <div>
      ${eyebrow('About the chambers')}
      <h2 data-split>We don't just practise law; we <em>engineer</em> solutions.</h2>
      <p data-reveal>A legal problem rarely arrives in one neat category. A bounced cheque can be a criminal case, a recovery suit and an insolvency lever all at once. The chambers look at the whole picture before choosing the court and the remedy.</p>
      <p data-reveal>The practice spans the Supreme Court and the Delhi High Court, along with the Saket District Courts, Magistrate courts and appellate tribunals, for businesses, professionals and individuals alike.</p>
      <div class="mvp">
        <div data-reveal><span>The mission</span><p>Deliver clear, well-researched advocacy that protects every client's rights and interests.</p></div>
        <div data-reveal><span>The vision</span><p>To be the chambers clients trust first when the stakes are high and time is short.</p></div>
        <div data-reveal><span>The promise</span><p>Absolute confidentiality, honest counsel and relentless preparation.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="process" data-dark data-hscroll>
  <div class="process-pin">
    <div class="container process-head">
      ${eyebrow('How a matter moves', true)}
      <h2 data-split>From first notice to <em>final order</em></h2>
    </div>
    <div class="process-track" data-hscroll-track>
      ${processSteps.map(([n, t, d]) => `<article class="process-card"><span class="process-n">${n}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
      <article class="process-card process-card-cta"><h3>Start with a conversation</h3><a class="btn btn-gold magnetic" href="/contact/"><span>Book a consultation</span>${arrow}</a></article>
    </div>
    <div class="process-bar"><span data-hscroll-bar></span></div>
  </div>
</section>

<section class="section services-acc">
  <div class="container services-grid">
    <div class="services-intro">
      ${eyebrow('Services & practice areas')}
      <h2 data-split>Comprehensive <em>legal</em> solutions</h2>
      <p data-reveal>Our practice encompasses legal disciplines in which personal liberties, civil rights, financial interests and the responsibilities of public institutions are at stake.</p>
      <div class="services-hover-img" aria-hidden="true" data-hover-img>${practices.map((p, i) => img(p.image, '', i === 0 ? 'is-active' : '')).join('')}</div>
    </div>
    <div class="accordion accordion-services" data-accordion>
      ${practices
        .map(
          (p, i) => `
      <div class="acc-item${i === 0 ? ' is-open' : ''}" data-hover-index="${i}">
        <button class="acc-head" aria-expanded="${i === 0}"><span><small>${p.n}</small>${p.title}</span><i class="acc-plus" aria-hidden="true"></i></button>
        <div class="acc-body"><div class="acc-body-inner">
          <p>${p.short}</p>
          <ul class="arrow-list">${p.covers.map((c) => `<li>${arrow}${c}</li>`).join('')}</ul>
          <a class="link-line" href="/practice-areas/${p.slug}/">View ${p.title} ${arrow}</a>
        </div></div>
      </div>`
        )
        .join('')}
    </div>
  </div>
  <div class="container trio">
    ${[
      ['Speed', 'Rapid response on notices, bail and urgent applications.'],
      ['Strategy', 'Court and remedy chosen for the outcome you need, not habit.'],
      ['Secrecy', 'Absolute advocate–client confidentiality on every matter.'],
    ]
      .map(([t, d]) => `<div class="trio-item" data-reveal><h4>${t}</h4><p>${d}</p></div>`)
      .join('')}
  </div>
</section>

<section class="section faq">
  <div class="container faq-grid">
    <div>
      ${eyebrow('Frequently asked')}
      <h2 data-split>Common <em>questions</em></h2>
      <p class="muted" data-reveal>Short answers to questions clients ask most often. Every matter is different, so treat these as a starting point.</p>
      <a class="btn btn-dark magnetic" href="/contact/" data-reveal><span>Ask your question</span>${arrow}</a>
    </div>
    ${faqList(homeFaqs)}
  </div>
</section>

<section class="section insights" id="blogs">
  <div class="container">
    <div class="section-head split">
      <div>${eyebrow('Legal insights')}<h2 data-split>From our <em>desk</em></h2></div>
      <a class="link-line" href="/insights/" data-reveal>All insights ${arrow}</a>
    </div>
    <div class="insight-grid">${insightCards(articles.slice(0, 3))}</div>
  </div>
</section>

${contactSection()}`;
  return layout({
    title: `${site.name} | Advocate, New Delhi | ${site.firm}`,
    description: `${site.firm}: criminal, cheque bounce (NI Act), civil, commercial recovery, insolvency and writ matters before the Supreme Court, the Delhi High Court and Delhi courts.`,
    active: '/',
    body,
    bodyClass: 'page-home',
    // Required attribution for the CC BY-SA 4.0 hero photo.
    credit: 'Hero photo: Supreme Court of India by <a href="https://commons.wikimedia.org/wiki/File:Supreme_Court_of_India_01.jpg" target="_blank" rel="noopener">Subhashish Panigrahi</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, converted to black and white.',
  });
}

function about() {
  const body = `
${pageHero({
  kicker: 'About Us',
  title: `Meet <em>${site.name}</em>`,
  text: "Over the past decade, Ankit Verma's engagement with the law has extended from disputes affecting individual rights and liberties to the representation of government and statutory institutions. These different dimensions of legal practice continue to shape his professional perspective and approach to advocacy.",
  image: 'av-office',
  crumbs: [['Home', '/'], ['About Us']],
})}

<section class="section">
  <div class="container profile-grid">
    <div class="profile-photo">
      <div class="img-reveal portrait-frame" data-img-reveal>${img('av-railing', 'Portrait of Ankit Verma', 'img-railing')}</div>
      <div class="profile-card" data-reveal>
        <strong>${site.name}</strong><span>Advocate · ${site.city}</span>
        <a href="${site.linkedin}" target="_blank" rel="noopener">${icons.linkedin} LinkedIn</a>
      </div>
    </div>
    <div class="profile-copy">
      ${eyebrow('Founding partner')}
      <h2 data-split>Different dimensions of law. <em>One professional purpose.</em></h2>
      <p data-reveal>Over the past decade, our practice has been shaped by the different circumstances in which individuals and institutions encounter the law. Representing their interests has brought us into legal environments where questions of personal liberty, public responsibility, civil rights and financial obligations carry consequences far beyond the courtroom.</p>
      <p data-reveal>Ankit Verma's appointments as Central Government Pleader before the Delhi High Court and subsequently as Senior Panel Counsel for the Union of India, alongside his professional association with the erstwhile North Delhi Municipal Corporation, have added a significant institutional dimension to our practice. These engagements sit alongside an independent litigation practice spanning the Delhi High Court and Delhi's district judiciary.</p>
      <p data-reveal>Our work encompasses legal disciplines that demand different forms of professional judgment. Criminal proceedings require a careful appreciation of liberty and individual rights; civil and financial disputes call for an understanding of competing obligations and entitlements; family proceedings demand sensitivity to personal circumstances, while public law requires an appreciation of the responsibilities and limitations of statutory authority.</p>
      <p data-reveal>What connects these different areas of our practice is a belief that effective advocacy begins with understanding. Understanding the people and institutions we represent, the circumstances that bring them before the courts, and the wider implications of the legal questions we are entrusted to address. It is this perspective that continues to shape the evolution of our practice.</p>
      <div class="value-chips" data-reveal>${site.values.map((v) => `<span>${v}</span>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section timeline-section" data-dark>
  <div class="container">
    <div class="section-head center">
      ${eyebrow('Our professional journey', true)}
      <h2 data-split>Early professional <em>years</em></h2>
    </div>
    <div class="journey" data-timeline>
      <span class="timeline-line" data-timeline-line aria-hidden="true"></span>
      ${journey
        .map(
          (j) => `
      <div class="j-item">
        <div class="j-copy" data-reveal>
          <span class="j-label">${j.label}</span>
          <h3>${esc(j.title)}</h3>
          ${j.org ? `<span class="j-org">${esc(j.org)}</span>` : ''}
          ${j.body.map((t) => `<p>${esc(t)}</p>`).join('')}
        </div>
        <div class="j-media img-reveal" data-img-reveal>${img(j.image, '')}</div>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container forums-grid">
    <div>
      ${eyebrow('Where we appear')}
      <h2 data-split>Supreme Court &amp; <em>High Court</em></h2>
      <p class="muted" data-reveal>Matters move through several tiers. Knowing each court's practice, from listing to the way a bench prefers arguments, matters as much as knowing the law.</p>
    </div>
    <ol class="forum-list">${site.forums.map((f, i) => `<li data-reveal><span>0${i + 1}</span>${f}</li>`).join('')}</ol>
  </div>
</section>

<section class="section philosophy">
  <div class="container">
    <div class="section-head center">
      ${eyebrow('Working philosophy')}
      <h2 data-split>How every brief is <em>handled</em></h2>
    </div>
    <div class="phil-grid">
      ${[
        ['Read everything', 'The answer is often in a document nobody looked at twice: a date on a bank memo, a clause in an agreement, a line in an FIR.'],
        ['Choose the court deliberately', 'Criminal complaint, civil suit, insolvency petition or writ: the right remedy saves years.'],
        ['Explain, then advise', 'Clients get the reasoning, not just the conclusion, so every decision is an informed one.'],
        ['Prepare for the bench', 'Short written notes, a clean compilation and precise arguments that respect the court\'s time.'],
      ]
        .map(([t, d], i) => `<div class="phil-card" data-reveal data-tilt><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`)
        .join('')}
    </div>
  </div>
</section>

${ctaBand()}`;
  return layout({
    title: `About Us | ${site.firm}`,
    description: `Profile of ${site.name}, advocate in New Delhi: education, experience, courts of practice and working philosophy.`,
    active: '/about/',
    body,
  });
}

function practiceIndex() {
  const body = `
${pageHero({
  kicker: 'Practice areas',
  title: 'Six practices. <em>One</em> standard.',
  text: 'From a Magistrate court complaint to the Supreme Court and High Court, every matter gets the same depth of preparation.',
  image: 'scales-desk',
  crumbs: [['Home', '/'], ['Practice Areas']],
})}
<section class="section">
  <div class="container">
    <div class="practice-grid">
      ${practices
        .map(
          (p) => `
      <a class="practice-card" href="/practice-areas/${p.slug}/" data-reveal>
        <div class="practice-media img-hover">${img(p.image, '')}<span class="practice-n">${p.n}</span></div>
        <div class="practice-body">
          <span class="practice-tag">${p.tag}</span>
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <span class="link-line">Explore ${arrow}</span>
        </div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section statute-band" data-dark>
  <div class="container">
    <div class="section-head center">
      ${eyebrow('Statutory framework', true)}
      <h2 data-split>The law we <em>work</em> with</h2>
    </div>
    <div class="statute-grid">
      ${[
        ['Criminal', 'BNS 2023 · BNSS 2023 · BSA 2023 · CrPC 1973'],
        ['Civil', 'CPC 1908 · Limitation Act 1963 · Contract Act 1872'],
        ['Commercial', 'Specific Relief Act 1963 · Companies Act 2013'],
        ['Cheque bounce', 'Negotiable Instruments Act 1881, ss. 138–148'],
        ['Insolvency', 'Insolvency and Bankruptcy Code 2016'],
        ['Constitutional', 'Constitution of India, Arts. 14, 21, 226, 227'],
      ]
        .map(([t, d]) => `<div class="statute" data-reveal><h3>${t}</h3><p>${d}</p></div>`)
        .join('')}
    </div>
  </div>
</section>
${ctaBand('Not sure which practice fits?', 'Many matters touch more than one area. Describe the problem and we will help you identify the right route.')}`;
  return layout({
    title: `Practice Areas | ${site.firm}`,
    description: 'Criminal litigation, cheque bounce (NI Act), civil and appellate litigation, commercial recovery, insolvency and company law, writ and constitutional matters.',
    active: '/practice-areas/',
    body,
  });
}

function practicePage(p) {
  const others = practices.filter((o) => o.slug !== p.slug).slice(0, 3);
  const related = articles.filter((a) => a.areas.includes(p.slug)).slice(0, 3);
  const body = `
${pageHero({
  kicker: `Practice area ${p.n}`,
  title: p.title,
  text: p.short,
  image: p.image,
  crumbs: [['Home', '/'], ['Practice Areas', '/practice-areas/'], [p.title]],
  actions: `<a class="btn btn-gold magnetic" href="/contact/"><span>Schedule a consultation</span>${arrow}</a><a class="btn btn-outline-light" href="/practice-areas/"><span>All practice areas</span></a>`,
})}
<section class="section">
  <div class="container detail-grid">
    <div class="detail-main">
      ${eyebrow('Overview')}
      <h2 data-split>${p.tag}</h2>
      ${p.intro.map((t) => `<p data-reveal>${t}</p>`).join('')}
      <h3 class="sub-h" data-reveal>What we cover</h3>
      <ul class="cover-grid">${p.covers.map((c) => `<li data-reveal><span class="tick"></span>${c}</li>`).join('')}</ul>
    </div>
    <aside class="detail-aside">
      <div class="aside-card" data-reveal>
        <h3>Statutory framework</h3>
        <ul>${p.statutes.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="aside-card aside-dark" data-reveal>
        <h3>What to bring</h3>
        <ul class="check-list">${p.bring.map((s) => `<li>${s}</li>`).join('')}</ul>
        <a class="btn btn-gold btn-sm" href="/contact/"><span>Book a consultation</span>${arrow}</a>
      </div>
    </aside>
  </div>
</section>
<section class="section steps-section" data-dark>
  <div class="container">
    <div class="section-head center">${eyebrow('The process', true)}<h2 data-split>How we <em>approach</em> it</h2></div>
    <ol class="steps" data-steps>
      ${p.steps.map(([t, d], i) => `<li class="step" data-reveal><span class="step-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>
<section class="section">
  <div class="container trio trio-cards">
    ${[
      ['Courtroom reach', 'Representation from Magistrate and District courts to the Supreme Court, the Delhi High Court and appellate tribunals.'],
      ['Integrated strategy', 'Criminal, civil and insolvency routes weighed together, so the remedy fits the goal.'],
      ['Client-centred advocacy', 'Strategy shaped around your personal and business stakes, not just the legal issue.'],
    ]
      .map(([t, d]) => `<div class="trio-item" data-reveal data-tilt><h4>${t}</h4><p>${d}</p></div>`)
      .join('')}
  </div>
</section>
<section class="section faq">
  <div class="container faq-grid">
    <div>${eyebrow('Questions')}<h2 data-split>${p.title}: <em>FAQs</em></h2><p class="muted" data-reveal>General information only. Your facts may change the answer.</p></div>
    ${faqList(p.faqs)}
  </div>
</section>
${related.length ? `<section class="section insights"><div class="container"><div class="section-head split"><div>${eyebrow('Related insights')}<h2 data-split>Further <em>reading</em></h2></div></div><div class="insight-grid">${insightCards(related)}</div></div></section>` : ''}
<section class="section related">
  <div class="container">
    <div class="section-head split"><div>${eyebrow('Other practice areas')}<h2 data-split>Explore <em>more</em></h2></div></div>
    <div class="related-grid">${others.map((o) => `<a class="related-card" href="/practice-areas/${o.slug}/" data-reveal><span>${o.n}</span><h3>${o.title}</h3><p>${o.tag}</p>${arrow}</a>`).join('')}</div>
  </div>
</section>
${ctaBand()}`;
  return layout({
    title: `${p.title} | ${site.name}, Advocate`,
    description: p.short,
    active: '/practice-areas/',
    body,
  });
}

function insightsIndex() {
  const [first, ...rest] = articles;
  const body = `
${pageHero({
  kicker: 'Legal insights',
  title: 'From our <em>desk</em>',
  text: 'Notes on recent judgments in cheque dishonour, insolvency and public law, and what they mean in practice.',
  image: 'constitution',
  crumbs: [['Home', '/'], ['Insights']],
})}
<section class="section">
  <div class="container">
    <a class="feature-insight" href="/insights/${first.slug}/" data-reveal>
      <div class="feature-media img-hover">${img(first.image, '')}</div>
      <div class="feature-body">
        <div class="insight-meta"><span>§ ${first.tags[2]}</span>${first.years ? `<span>${first.years}</span>` : ''}<span>${first.read}</span></div>
        <h2>${esc(first.title)}</h2>
        <p>${first.excerpt}</p>
        <span class="link-line">Read insight ${arrow}</span>
      </div>
    </a>
    <div class="insight-grid insight-grid-index">${insightCards(rest)}</div>
  </div>
</section>
${ctaBand('Facing a similar issue?')}`;
  return layout({
    title: `Legal Insights | ${site.firm}`,
    description: "Articles on cheque dishonour under Section 138, insolvency under the IBC and borrowers' rights.",
    active: '/insights/',
    body,
  });
}

function blogsIndex() {
  const reels = instaPosts.filter((p) => p.kind === 'reel').length;
  const chip = (k, label, count, on = false) =>
    `<button class="blog-chip${on ? ' is-on' : ''}" type="button" data-blog-filter="${k}" aria-pressed="${on}">${label}<sup>${count}</sup></button>`;
  const card = (p) => `
      <article class="blog-card" data-blog-card data-kind="${p.kind}" data-url="${p.url}" data-embed="${p.embed}" tabindex="0" role="button" aria-label="Post No. ${p.n}: bring to front">
        <div class="blog-card-top"><span class="blog-n">No. ${p.n}</span><span class="blog-kind">${p.kind === 'reel' ? 'Reel' : 'Post'}</span></div>
        <div class="blog-embed"><iframe src="${p.embed}" title="Instagram ${p.kind} No. ${p.n}" loading="lazy" scrolling="no" tabindex="-1"></iframe></div>
      </article>`;
  const body = `
${pageHero({
  kicker: 'Blogs',
  title: 'Notes from <em>the bar</em>',
  text: 'Short explainers, updates from court and practical legal pointers, as shared on our social handle.',
  image: 'law-library',
  crumbs: [['Home', '/'], ['Blogs']],
})}
<section class="section blogs" data-blogs>
  <div class="container">
    <div class="section-head split">
      <div>${eyebrow('On Instagram')}<h2 data-split>From our <em>feed</em></h2></div>
      <div class="blog-controls" data-reveal>
        <div class="blog-chips" role="group" aria-label="Filter posts">${chip('all', 'All', instaPosts.length, true)}${chip('post', 'Posts', instaPosts.length - reels)}${reels ? chip('reel', 'Reels', reels) : ''}</div>
      </div>
    </div>
    <div class="blog-grid" data-blog-grid>${instaPosts.map(card).join('')}
    </div>
  </div>
</section>
<div class="blog-pop" data-blog-pop hidden>
  <div class="blog-pop-shade" data-blog-close></div>
  <div class="blog-pop-card" data-blog-pop-card role="dialog" aria-modal="true" aria-label="Instagram post">
    <div class="blog-card-top"><span class="blog-n" data-blog-pop-n></span><span class="blog-kind" data-blog-pop-kind></span></div>
    <a class="blog-pop-link" data-blog-pop-link href="#" target="_blank" rel="noopener" aria-label="Open this post on Instagram">
      <div class="blog-embed"><iframe data-blog-pop-frame title="Instagram post" scrolling="no" tabindex="-1"></iframe></div>
      <span class="blog-pop-cta">Click again to open on Instagram ${arrowUp}</span>
    </a>
  </div>
  <button class="blog-pop-close" type="button" data-blog-close aria-label="Close"><span></span><span></span></button>
</div>
${ctaBand('Facing a similar issue?')}`;
  return layout({
    title: `Blogs | ${site.firm}`,
    description: `Legal explainers and updates from ${site.firm}, as shared on Instagram.`,
    active: '/blogs/',
    body,
    bodyClass: 'page-blogs',
  });
}

function articlePage(a) {
  // Keep reading: posts on the same statute first, then the rest.
  const others = articles
    .filter((o) => o.slug !== a.slug)
    .sort((x, y) => (y.tags[1] === a.tags[1]) - (x.tags[1] === a.tags[1]) || x.order - y.order)
    .slice(0, 3);
  const toc = [
    ...a.sections.map((s) => [s.id, s.h]),
    ...(a.faqs.length ? [['faqs', 'Frequently Asked Questions']] : []),
    ...(a.takeaways.length ? [['key-takeaways', 'Key Takeaways']] : []),
  ];
  const sec = (s) => `<section class="art-sec" id="${s.id}"><h2>${s.h}</h2>${s.html}</section>`;
  const body = `
<section class="article-hero" data-dark>
  <div class="container article-hero-inner">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><i>/</i><a href="/insights/">Insights</a><i>/</i><span>Article</span></nav>
    <div class="tag-row" data-reveal>${a.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    <h1 data-split>${esc(a.title)}</h1>
    <p class="lead" data-reveal>${a.excerpt}</p>
    <div class="byline" data-reveal>${img('av-face', '')}<div><strong>${site.name}</strong><span>Advocate · ${a.read}</span></div></div>
  </div>
</section>
<div class="article-cover container"><div class="img-reveal" data-img-reveal>${img(a.image, '')}</div></div>
<section class="section article-section">
  <div class="container article-grid">
    <aside class="toc" data-toc>
      <span class="toc-title">On this page</span>
      <ol>${toc.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ol>
    </aside>
    <article class="prose">
      ${a.quote ? `<blockquote class="art-quote">${a.quote}</blockquote>` : ''}
      ${a.sections.map(sec).join('')}
      ${a.faqs.length ? `<section class="art-sec" id="faqs"><h2>Frequently Asked Questions</h2>${faqList(a.faqs)}</section>` : ''}
      ${a.takeaways.length ? `<section class="art-sec" id="key-takeaways"><h2>Key Takeaways</h2>
        <div class="takeaways">${a.takeaways.map(([t, d], i) => `<div class="takeaway"><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
      </section>` : ''}
      <p class="art-note">This article is for general information only and is not legal advice. It reflects the law as understood at the time of writing; check the current position before acting. It is not advertising or solicitation of work, and reading it does not create an advocate–client relationship.</p>
      <a class="link-line" href="/insights/">${arrow} Back to legal insights</a>
    </article>
  </div>
</section>
<section class="section insights">
  <div class="container">
    <div class="section-head split"><div>${eyebrow('Keep reading')}<h2 data-split>More <em>insights</em></h2></div></div>
    <div class="insight-grid">${insightCards(others)}</div>
  </div>
</section>
${ctaBand()}`;
  return layout({ title: `${a.title} | ${site.name}`, description: a.excerpt.replace(/<[^>]+>/g, ''), active: '/insights/', body, bodyClass: 'page-article' });
}

function contact() {
  const body = `
${pageHero({
  kicker: 'Contact',
  title: 'Let\'s talk about your <em>matter</em>',
  text: 'Tell us briefly what you are facing and any urgent dates. Every enquiry is read personally and kept strictly confidential.',
  image: 'gavel-spotlight',
  crumbs: [['Home', '/'], ['Contact']],
})}
${contactSection()}
<section class="section faq">
  <div class="container faq-grid">
    <div>${eyebrow('Before you write')}<h2 data-split>Helpful to <em>know</em></h2></div>
    ${faqList([
      ['What should I include in my enquiry?', 'A short description of the matter, the court or authority involved (if any), the next date of hearing or deadline, and how best to reach you. Please do not send original documents.'],
      ['Does contacting you create an advocate–client relationship?', 'No. A relationship begins only once we have agreed to act for you and confirmed it in writing.'],
      ['Do you take urgent matters?', 'Urgent bail, notice and interim relief matters are prioritised. Mention the urgency and the date clearly in your enquiry.'],
      ['Is my information kept confidential?', 'Yes. Enquiries are used only to respond to you and assess the matter.'],
    ])}
  </div>
</section>`;
  return layout({ title: `Contact | ${site.firm}`, description: `Contact ${site.name}, advocate in New Delhi.`, active: '/contact/', body });
}

function notFound() {
  return layout({
    title: `Page not found | ${site.name}`,
    description: 'Page not found.',
    active: '',
    body: `<section class="page-hero nf" data-dark><div class="container page-hero-inner"><span class="eyebrow eyebrow-light">404</span><h1 data-split>This page has been <em>adjourned</em></h1><p class="lead">The page you are looking for does not exist.</p><div class="hero-actions"><a class="btn btn-gold" href="/"><span>Back home</span>${arrow}</a></div></div></section>`,
  });
}

// ---------- Write ----------
const pages = {
  'index.html': home(),
  'about/index.html': about(),
  'practice-areas/index.html': practiceIndex(),
  'insights/index.html': insightsIndex(),
  'blogs/index.html': blogsIndex(),
  'contact/index.html': contact(),
  '404.html': notFound(),
};
practices.forEach((p) => (pages[`practice-areas/${p.slug}/index.html`] = practicePage(p)));
articles.forEach((a) => (pages[`insights/${a.slug}/index.html`] = articlePage(a)));

// Public URL for a generated file: about/index.html -> /about/
const urlFor = (file) => `${SITE_URL}/${file.replace(/index\.html$/, '')}`;

for (const [file, html] of Object.entries(pages)) {
  const out = join(root, file);
  mkdirSync(dirname(out), { recursive: true });
  // 404 gets noindex; every other page gets its canonical address.
  const seo = file === '404.html'
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${urlFor(file)}">\n<meta property="og:url" content="${urlFor(file)}">`;
  writeFileSync(out, html.replace('<!--seo-url-->', seo));
}

// Sitemap and robots.txt go in public/ so Vite copies them to the site root.
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).filter((f) => f !== '404.html').map((f) => `  <url><loc>${urlFor(f)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap);
writeFileSync(join(root, 'public', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(join(root, 'pages.json'), JSON.stringify(Object.keys(pages), null, 2));
console.log(`Generated ${Object.keys(pages).length} pages`);
