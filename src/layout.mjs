import { icon } from './icons.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const NAV = [
  { label: 'Home', href: 'index.html' },
  {
    label: 'About', href: 'about.html', children: [
      { label: 'Our story', href: 'about.html', desc: 'Vision, mission and values' },
      { label: 'Team & Board', href: 'team.html', desc: 'The people behind RRF' },
      { label: 'Partners', href: 'partners.html', desc: 'Who we work with' },
      { label: 'FAQ', href: 'faq.html', desc: 'Common questions' },
    ],
  },
  { label: 'Programmes', href: 'programmes.html', mega: true },
  { label: 'Impact', href: 'impact.html' },
  {
    label: 'Media', href: 'news.html', children: [
      { label: 'News & Stories', href: 'news.html', desc: 'Updates from the field' },
      { label: 'Events', href: 'events.html', desc: 'Forums, dialogues, meetings' },
      { label: 'Gallery', href: 'gallery.html', desc: 'Our work in pictures' },
      { label: 'Resources', href: 'resources.html', desc: 'Reports & publications' },
    ],
  },
  { label: 'Get Involved', href: 'get-involved.html' },
  { label: 'Contact', href: 'contact.html' },
];

function isActive(item, path) {
  if (item.href === path) return true;
  return (item.children || []).some((c) => c.href === path) || (path.startsWith('news/') && item.label === 'Media');
}

function header(site, path, base, hasGallery, programmes = []) {
  const nav = NAV.map((item) => (item.children ? { ...item, children: item.children.filter((c) => hasGallery || c.href !== 'gallery.html') } : item));
  const items = nav.map((item) => {
    const active = isActive(item, path) ? ' is-active' : '';
    if (item.mega && programmes.length) {
      const card = (p) => `<li><a class="mm-item" href="${base}programmes.html#${p.slug}"><span class="mm-icon">${icon(p.icon)}</span><span class="mm-text"><strong>${esc(p.title)}</strong><span>${esc(p.menu || '')}</span></span></a></li>`;
      const group = (title, kind) => `<div class="mm-col"><p class="mm-head">${title}</p><ul class="mm-list">${programmes.filter((p) => p.kind === kind).map(card).join('')}</ul></div>`;
      return `<li class="has-sub has-mega">
        <button class="nav-link${active}" type="button" aria-expanded="false">${item.label}<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        <div class="sub sub-mega">
          <a class="mm-feature" href="${base}programmes.html"${path === 'programmes.html' ? ' aria-current="page"' : ''}>
            <img src="${base}assets/img/photos/community-members-field-800.jpg" alt="" loading="lazy" width="800" height="533">
            <span class="mm-feature-text"><strong>Our programmes</strong><span>Six areas of work, one goal: secure rights and better lives for Liberia's rural communities.</span><em>View all programmes ${icon('arrow')}</em></span>
          </a>
          <div class="mm-grid">${group('Programmes', 'programme')}${group('Cross-cutting', 'cross')}</div>
        </div>
      </li>`;
    }
    if (!item.children) {
      return `<li><a class="nav-link${active}" href="${base}${item.href}"${item.href === path ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    }
    const sub = item.children
      .map((c) => `<li><a href="${base}${c.href}"${c.href === path ? ' aria-current="page"' : ''}><strong>${c.label}</strong><span>${c.desc}</span></a></li>`)
      .join('');
    return `<li class="has-sub">
        <button class="nav-link${active}" type="button" aria-expanded="false">${item.label}<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        <ul class="sub">${sub}</ul>
      </li>`;
  }).join('');

  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="topbar">
    <div class="wrap topbar-inner">
      <span class="topbar-msg">${icon('pin')} Paynesville City, Monrovia, Liberia</span>
      <span class="topbar-links">
        <a href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
        <a href="tel:${site.phoneRaw}">${icon('phone')} ${site.phone}</a>
      </span>
    </div>
  </div>
  <div class="wrap nav-row">
    <a class="brand" href="${base}index.html" aria-label="${esc(site.name)}, home">
      <img src="${base}assets/img/rrf-logo.jpg" alt="Rights &amp; Rice Foundation logo" width="415" height="106">
    </a>
    <nav class="nav" aria-label="Main" id="site-nav">
      <ul class="nav-list">${items}</ul>
      <div class="nav-mobile-extra">
        <a class="btn btn-gold btn-block" href="${base}donate.html">${icon('heart')} Donate</a>
        <a class="btn btn-ghost-dark btn-block" href="https://wa.me/${site.whatsapp}">${icon('whatsapp')} WhatsApp us</a>
      </div>
    </nav>
    <div class="nav-actions">
      <button class="nav-search" type="button" aria-label="Search the website" data-search-open>${icon('search')}</button>
      <a class="btn btn-gold btn-sm nav-donate" href="${base}donate.html">${icon('heart')}<span>Donate</span></a>
      <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">${icon('menu', 'i-open')}${icon('close', 'i-close')}</button>
    </div>
  </div>
</header>`;
}

function footer(site, base, year) {
  const col = (title, links) =>
    `<div class="f-col"><h3>${title}</h3><ul>${links.map(([l, h]) => `<li><a href="${base}${h}">${l}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer">
  <div class="footer-cta">
    <div class="wrap footer-cta-inner">
      <div>
        <p class="eyebrow eyebrow-gold">Stay informed</p>
        <h2>News from the field, a few times a year.</h2>
      </div>
      <form class="newsletter" data-form="newsletter" novalidate><input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="sr-only" for="nl-email">Email address</label>
        <input id="nl-email" type="email" name="email" placeholder="Your email address" required autocomplete="email">
        <button class="btn btn-gold" type="submit">Subscribe ${icon('arrow')}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
  <div class="wrap footer-main">
    <div class="f-brand">
      <div class="f-logo"><img src="${base}assets/img/rrf-logo.jpg" alt="Rights &amp; Rice Foundation" width="415" height="106" loading="lazy"></div>
      <p>${esc(site.mission)}</p>
      <div class="social">
        ${site.facebook ? `<a href="${site.facebook}" aria-label="Facebook" rel="noopener">${icon('facebook')}</a>` : ''}
        <a href="https://wa.me/${site.whatsapp}" aria-label="WhatsApp" rel="noopener">${icon('whatsapp')}</a>
        <a href="mailto:${site.email}" aria-label="Email">${icon('mail')}</a>
      </div>
    </div>
    ${col('Organisation', [['Our story', 'about.html'], ['Team & Board', 'team.html'], ['Partners', 'partners.html'], ['FAQ', 'faq.html']])}
    ${col('Our work', [['Programmes', 'programmes.html'], ['Impact', 'impact.html'], ['News & Stories', 'news.html'], ['Resources', 'resources.html']])}
    ${col('Take action', [['Donate', 'donate.html'], ['Volunteer', 'get-involved.html#volunteer'], ['Careers', 'get-involved.html#careers'], ['Partner with us', 'get-involved.html#partner']])}
    <div class="f-col f-contact">
      <h3>Visit us</h3>
      <address>${site.address.join('<br>')}</address>
      <p><a href="tel:${site.phoneRaw}">${site.phone}</a><br><a href="mailto:${site.email}">${site.email}</a></p>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${year} ${esc(site.legalName)}. Registered non-profit, Liberia. Founded ${site.foundedLabel}.</p>
    <p class="f-values"><span>Respect</span><span>Equity</span><span>Justice</span></p>
  </div>
</footer>
<div class="search-overlay" data-search-dialog data-base="${base}" hidden>
  <div class="search-box" role="dialog" aria-modal="true" aria-label="Search the website">
    <form class="search-form" role="search" autocomplete="off">
      ${icon('search')}
      <label class="sr-only" for="site-search">Search</label>
      <input id="site-search" type="search" placeholder="Search programmes, stories, reports…" maxlength="80">
      <button type="button" class="search-close" aria-label="Close search">${icon('close')}</button>
    </form>
    <div class="search-results" aria-live="polite"></div>
    <p class="search-tips">Try: <button type="button">land rights</button> <button type="button">donate</button> <button type="button">New Liberty</button> <button type="button">volunteer</button></p>
  </div>
</div>
<div class="assistant" data-assistant data-base="${base}">
  <button class="ast-hint" type="button" tabindex="-1" aria-hidden="true">Have a question about RRF? <strong>Ask me</strong></button>
  <section class="ast-panel" id="ast-panel" role="dialog" aria-modal="false" aria-labelledby="ast-title" hidden>
    <header class="ast-head">
      <span class="ast-avatar" aria-hidden="true">${icon('chat')}</span>
      <div><h2 id="ast-title">Ask RRF</h2><p><span class="ast-dot"></span> Answers about our work, instantly</p></div>
      <button class="ast-close" type="button" aria-label="Close chat">${icon('close')}</button>
    </header>
    <div class="ast-log" role="log" aria-live="polite"></div>
    <form class="ast-form" autocomplete="off">
      <label class="sr-only" for="ast-input">Type your question</label>
      <input id="ast-input" type="text" placeholder="Type your question…" maxlength="300">
      <button type="submit" aria-label="Send">${icon('send')}</button>
    </form>
    <p class="ast-foot">Prefer a person? <a href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello Rights & Rice Foundation,')}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp our team</a></p>
  </section>
  <button class="ast-launch" type="button" aria-expanded="false" aria-controls="ast-panel" aria-label="Ask RRF: chat assistant"><span class="ast-ic-open">${icon('chat')}</span><span class="ast-ic-close">${icon('close')}</span><span class="ast-label">Ask RRF</span></button>
</div>`;
}

export function layout({ site, path, title, description, body, ogType = 'website', hasGallery = false, programmes = [] }) {
  const depth = path.split('/').length - 1;
  const base = path === '404.html' ? '/' : depth ? '../'.repeat(depth) : '';
  const year = new Date().getFullYear();
  const fullTitle = path === 'index.html' ? `${site.name} | Land, rights & livelihoods in Liberia` : `${title} | ${site.name}`;
  const canonical = `${site.url}/${path === 'index.html' ? '' : path}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.legalName,
    alternateName: site.short,
    url: site.url,
    logo: `${site.url}/assets/img/rrf-logo.jpg`,
    foundingDate: '2007-03',
    email: site.email,
    telephone: site.phoneRaw,
    address: { '@type': 'PostalAddress', streetAddress: 'Sieda Estate, S.D. Cooper Road', addressLocality: 'Paynesville City', addressRegion: 'Montserrado', addressCountry: 'LR' },
    sameAs: [site.facebook].filter(Boolean),
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#291866">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/img/favicon-48.png" sizes="48x48" type="image/png">
<link rel="icon" href="${base}assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">
<link rel="preload" href="${base}assets/fonts/inter-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/fraunces-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/fonts.css">
<link rel="stylesheet" href="${base}assets/css/styles.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${header(site, path, base, hasGallery, programmes)}
<main id="main">
${body}
</main>
${footer(site, base, year)}
<script src="${base}assets/js/assistant.js" defer></script>
<script src="${base}assets/js/search.js" defer></script>
<script src="${base}assets/js/main.js" defer data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.email)}"></script>
</body>
</html>
`;
}
